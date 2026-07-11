import OpenAI from 'openai'
import sql from '../configs/db.js'
import { clerkClient } from '@clerk/express'
import axios from 'axios';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
// pdf-parse is a CommonJS module without an ES default export. use createRequire
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

//Connect GeminiAi
const openaiClient = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

// A wrapper to handle 429 rate limit with retry and backoff
const AI = {
    chat: {
        completions: {
            create: async (params) => {
                let retries = 5;
                let delay = 1000; // start with 1 second delay
                while (retries > 0) {
                    try {
                        return await openaiClient.chat.completions.create(params);
                    } catch (error) {
                        const isRateLimit = error.status === 429 || 
                                            (error.message && error.message.includes('429')) || 
                                            error.statusCode === 429;
                        if (isRateLimit) {
                            retries--;
                            if (retries === 0) throw error;
                            console.warn(`Gemini API 429 rate limit encountered. Retrying in ${delay}ms... (${retries} retries left)`);
                            await new Promise(resolve => setTimeout(resolve, delay));
                            delay *= 2.5; // exponential backoff
                        } else {
                            throw error;
                        }
                    }
                }
            }
        }
    }
};

// Generate Article
export const generateArticle = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, length } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{
                role: "user",
                content: prompt,
            },
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'article')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Blog-Title
export const generateBlogTitle = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: prompt, },],
            temperature: 0.7,
            max_tokens: 100,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'blog_title')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Book-Title
export const generateBookTitle = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate catchy book titles for: ${prompt}`, },],
            temperature: 0.7,
            max_tokens: 100,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'book_title')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Generate Image
export const generateImage = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, publish } = req.body;
        const plan = req.plan;

        // premium
        if (plan !== 'premium') {
            return res.json({ success: false, message: 'This feature is only available for premium users.' })
        }

        //Generate image using ClipDrop API
        const formData = new FormData()
        formData.append('prompt', prompt)
        const { data } = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
            headers: { 'x-api-key': process.env.CLIPDROP_API_KEY, },
            responseType: 'arraybuffer',
        })

        const base64Image = `data:image/png;base64,${Buffer.from(data, 'binary').toString('base64')}`;

        const { secure_url } = await cloudinary.uploader.upload(base64Image)


        await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
    VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})`;

        res.json({ success: true, content: secure_url })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Remove Image Background
export const removeImageBackground = async (req, res) => {
    try {
        const { userId } = req.auth;
        const image = req.file;
        const plan = req.plan;

        // premium
        if (plan !== 'premium') {
            return res.json({ success: false, message: 'This feature is only available for premium users.' })
        }



        const { secure_url } = await cloudinary.uploader.upload(image.path, {
            transformation: [
                {
                    effect: "background_removal",
                    background_removal: 'remove-the-background'
                }
            ]
        });


        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, 'Remove background from image', ${secure_url}, 'image')`;

        res.json({ success: true, content: secure_url })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Remove Image Object
export const removeImageObject = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { object } = req.body;
        const image = req.file;
        const plan = req.plan;

        // premium
        if (plan !== 'premium') {
            return res.json({ success: false, message: 'This feature is only available for premium users.' })
        }



        const { public_id } = await cloudinary.uploader.upload(image.path)
        const imageUrl = cloudinary.url(public_id, {
            transformation: [{ effect: `gen_remove:${object}` }],
            resource_type: 'image'
        })


        await sql`INSERT INTO creations (user_id, prompt, content, type)
        VALUES (${userId}, ${`Remove ${object} from image`}, ${imageUrl}, 'image')`;

        res.json({ success: true, content: imageUrl })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Resume Review
export const resumeReview = async (req, res) => {
    try {
        const { userId } = req.auth;
        const resume = req.file;
        const plan = req.plan;

        // premium
        if (plan !== 'premium') {
            return res.json({ success: false, message: 'This feature is only available for premium users.' })
        }


        if (resume.size > 5 * 1024 * 1024) {
            return res.json({ success: false, message: 'File size should be less than 5MB.' })
        }

        const dataBuffer = fs.readFileSync(resume.path);
        const parser = new PDFParse({ data: dataBuffer });
        const pdfData = await parser.getText();
        await parser.destroy();

        const prompt = `Review the following resume and provide constructive 
        feedback on its strengths, weaknesses, and areas for improvement.Resume
        Content:\n\n${pdfData.text}`;

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{
                role: "user",
                content: prompt,
            },
            ],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
        VALUES (${userId}, 'Review the uploaded resume', ${content}, 'resume-review')`;

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Blog-Topic-Ideas
export const generateBlogTopicIdeas = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 10 creative blog topic ideas about: ${prompt}`, },],
            temperature: 0.7,
            max_tokens: 500,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'blog_topic_ideas')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Image-Brief-For-Blog
export const generateImageBrief = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a detailed image brief and AI image generation prompt for a blog post about: ${prompt}. The brief should include style, color palette, and composition.`, },],
            temperature: 0.7,
            max_tokens: 500,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'image_brief')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Blog-Content
export const generateBlogContent = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a high-quality, engaging blog post about: ${prompt}. Use a balanced, informative tone and include relevant headings.`, },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'blog_content')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

//Blog-Outline
export const generateBlogOutline = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a comprehensive blog post outline for the topic: ${prompt}. Include a catchy introduction, main talking points, and a conclusion.`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
    VALUES (${userId}, ${prompt}, ${content}, 'blog_outline')`;

        //Not premium
        if (plan !== 'premium') {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({ success: true, content })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}

// Human Written blog post
export const generateHumanBlog = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a blog post about "${prompt}" that sounds truly human. Use personal anecdotes (simulated), varying sentence lengths, a conversational tone, and avoid robotic listicles. Focus on storytelling and emotional connection.`, },],
            temperature: 0.8,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'human_blog')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// SEO-Optimized blog post
export const generateSeoBlog = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, keywords } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write an SEO-optimized blog post about "${prompt}". Naturally integrate the following keywords: ${keywords}. Use H2 and H3 tags, a clear meta description at the end, and focus on high-intent search phrases.`, },],
            temperature: 0.6,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'seo_blog')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Advanced Blog post
export const generateAdvancedBlog = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write an advanced, deep-dive blog post about "${prompt}". Use professional terminology, include a "Key Takeaways" section, an FAQ, and provide deep insights that go beyond surface-level information.`, },],
            temperature: 0.5,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'advanced_blog')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Rewrite Article with Keywords
export const rewriteArticleKeywords = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, keywords } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Rewrite the following article to make it more engaging while naturally incorporating these keywords: ${keywords}. Article: ${prompt}`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'rewrite_keywords')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Quick 1-Click Blog post
export const generateQuickBlog = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate a quick, concise, and ready-to-publish blog post on: "${prompt}". Keep it under 600 words but ensure it is informative and well-structured.`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'quick_blog')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Blog Content Calendar
export const generateBlogCalendar = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a 4-week blog content calendar for the niche: "${prompt}". For each week, provide 2 blog titles, a brief summary of the post, and suggested keywords to target. Format it as a clear weekly plan.`, },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'blog_calendar')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// YT Script Outline Generator
export const generateYTScriptOutline = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a detailed YouTube script outline for the video topic: "${prompt}". Include a Hook, Intro, 3-5 Main Points with sub-points, a Mid-roll Call to Action, and an Outro.`, },],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_outline')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// YT Hook & Intro Maker
export const generateYTHookIntro = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 3 viral hook options and a matching intro script for a YouTube video about: "${prompt}". Focus on grabbing attention in the first 3 seconds.`, },],
            temperature: 0.8,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_hook_intro')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// YT Research Questions Generator
export const generateYTResearchQuestions = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 10 deep research questions a YouTuber should answer or investigate to make the best possible video about: "${prompt}". Focus on finding unique angles and data points.`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_research')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// YouTube Audience Analysis
export const generateYTAudienceAnalysis = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Analyze the potential target audience for a YouTube channel about: "${prompt}". Identify their demographics, pain points, what they value, and which other creators they likely watch.`, },],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_audience')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Funny Short Script Generator
export const generateFunnyShortScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a funny, relatable short script for a 60-second video (Shorts/TikTok/Reels) about: "${prompt}". Use humor, quick dialogue, and specify camera cuts or visual cues.`, },],
            temperature: 0.9,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'funny_script')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Video Intro Script Creator
export const generateVideoIntroScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create 3 professional video intro script versions for: "${prompt}". Include one High-Energy version, one Professional version, and one Curiosity-Gap version.`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'video_intro')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Script for Podcasting
export const generatePodcastScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a professional podcast episode script or segment outline for the topic: "${prompt}". Include an intro theme transition, main interview or solo talking points, and a sign-off.`, },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'podcast_script')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Viral Shorts/Reels Script
export const generateViralShortsScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a high-retention viral script for a 30-45 second Reel or Short about: "${prompt}". Focus on a fast pace, text-on-screen cues, and a loop-friendly ending.`, },],
            temperature: 0.8,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'viral_shorts')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// All-in-One YT Content
export const generateYTAllInOne = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate a complete YouTube package for the topic: "${prompt}". Include: 5 Catchy Titles, a Detailed Description with SEO keywords, 10 Video Tags, and a structured Script Outline.`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_all_in_one')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Script for YouTube Video
export const generateYTScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a full, engaging YouTube video script for the topic: "${prompt}". Include narration, visual cues, and a strong call to action.`, },],
            temperature: 0.7,
            max_tokens: 2500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_script')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// YT Idea & Content Planner
export const generateYTPlanner = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a comprehensive content plan for a YouTube channel focusing on: "${prompt}". Include 10 video ideas, target audience persona, and a posting schedule.`, },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_planner')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Youtube Tag Generator
export const generateYTTags = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 30 highly relevant, SEO-optimized tags for a YouTube video about: "${prompt}". Provide them as a comma-separated list.`, },],
            temperature: 0.6,
            max_tokens: 500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_tags')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Explainer Video Script
export const generateExplainerScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a clear and engaging explainer video script for: "${prompt}". Focus on simplifying complex concepts for a general audience.`, },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'explainer_script')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Shorts & Reels Creator
export const generateShortsCreator = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 5 viral short-form video ideas (Shorts/Reels) for: "${prompt}". For each, include a hook, a quick value point, and a CTA.`, },],
            temperature: 0.8,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'shorts_creator')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Description & Tags
export const generateDescriptionTags = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write an SEO-optimized YouTube video description and generate 15 relevant tags for a video about: "${prompt}".`, },],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'desc_tags')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Youtube Script Creator
export const generateYTQuickScript = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a professional YouTube script for: "${prompt}". Differentiate from a standard script by focusing on high-retention structural beats.`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_quick_script')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Title & Thumbnail Ideas
export const generateTitleThumb = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 5 catchy YouTube titles and 5 detailed thumbnail visual concepts for a video about: "${prompt}". Focus on high click-through rates.`, },],
            temperature: 0.8,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'title_thumb')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Timestamps
export const generateTimestamps = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate a logical set of video timestamps for a YouTube video outline about: "${prompt}". Break it down into clear sections with time placeholders.`, },],
            temperature: 0.6,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'yt_timestamps')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Rewriting Tools
export const rewriteArticle = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Rewrite the following article to improve its flow, tone, and readability while keeping the core message identical: ${prompt}`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'rewrite_article')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const paraphraseContent = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Paraphrase the following content to make it sound unique and fresh without changing its meaning: ${prompt}`, },],
            temperature: 0.8,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'paraphrase')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const rewriteExtreme = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Perform an extreme AI rewrite of the following content. Transform the style, vocabulary, and structure completely while preserving the central facts and information: ${prompt}`, },],
            temperature: 1.0,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'rewrite_extreme')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const rewritePlagiarismFree = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Rewrite the following text to ensure it is 100% plagiarism-free and original while maintaining high professional quality: ${prompt}`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'rewrite_plagiarism_free')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// SEO Tools
export const generateKeywordCluster = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Perform keyword clustering for the search term: "${prompt}". Group keywords into logical clusters, identify the search intent for each group, and suggest a content piece for each cluster.`, },],
            temperature: 0.5,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'seo_cluster')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateSeoGuide = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a comprehensive On-Page SEO guide for a blog post about: "${prompt}". Include recommended H1, H2, H3 tags, related keywords to include, internal linking opportunities, and schema markup suggestions.`, },],
            temperature: 0.6,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'seo_guide')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateQuoraAnswer = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write a helpful, detailed, and non-spammy Quora answer for the following question: "${prompt}". Naturally mention our tool or niche where appropriate and provide genuine value.`, },],
            temperature: 0.7,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'quora_answer')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateTopicalMap = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a topical map for "${prompt}" to build authority. Map out the main pillars and sub-topics required to become a topical expert in this niche.`, },],
            temperature: 0.5,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'topical_map')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateMetaTags = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 3 options for an SEO-optimized Meta Title and Meta Description for a page about: "${prompt}". Ensure they meet character limit best practices (60 for title, 160 for desc).`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'meta_tags')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Social Media Tools
export const generateInstaBio = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 5 creative Instagram bio options and 3 potential page names for a niche or brand focusing on: "${prompt}". Include emojis and a clear value proposition.`, },],
            temperature: 0.8,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'insta_bio')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateSocialCalendar = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Create a 4-week social media content calendar for "${prompt}". Include 3 posts per week with suggested visuals, captions, and platform targets (Insta, FB, LinkedIn).`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'social_calendar')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateReplies = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, platform } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 3 professional and engaging reply options for a ${platform} post/comment: "${prompt}".`, },],
            temperature: 0.7,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'social_replies')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateMotivationalPost = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Write 5 original and inspiring motivational post captions for social media related to: "${prompt}". Include relevant hashtags.`, },],
            temperature: 0.9,
            max_tokens: 1000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'motivational_post')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

export const generateTikTokCaption = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate 5 viral-style TikTok caption options for a video about: "${prompt}". Include trending emojis, a hook, and a list of 10 relevant niche hashtags.`, },],
            temperature: 0.8,
            max_tokens: 800,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, 'tiktok_caption')`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// E-commerce Tools
export const generateEcommerceResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'redbubble_seo':
                systemPrompt = `Generate a Redbubble SEO kit for "${prompt}". Include a catchy title, 15 relevant tags (comma separated), and a search-optimized description.`;
                break;
            case 'ugc_script':
                systemPrompt = `Write a 60-second UGC (User Generated Content) ad script for "${prompt}". Focus on a hook, problem, solution, and CTA. Include stage directions.`;
                break;
            case 'influencer_outreach':
                systemPrompt = `Draft a professional and persuasive influencer outreach email for "${prompt}". Focus on mutual benefit and a clear call to action.`;
                break;
            case 'refund_response':
                systemPrompt = `Draft a polite and professional response email for a customer requesting a refund/exchange for: "${prompt}". Focus on customer satisfaction and brand reputation.`;
                break;
            case 'renewal_reminder':
                systemPrompt = `Write a friendly and urgent subscription renewal reminder email for: "${prompt}". Include a reason to renew and a clear link placeholder.`;
                break;
            case 'loyalty_ideas':
                systemPrompt = `Brainstorm 5 creative customer loyalty program ideas for a brand selling: "${prompt}". Focus on retention and community building.`;
                break;
            case 'buying_guide':
                systemPrompt = `Create a comprehensive product buying guide for: "${prompt}". Help customers understand what to look for, pros/cons, and how to choose the best option.`;
                break;
            case 'product_description':
                systemPrompt = `Write a high-converting, SEO-optimized product description for: "${prompt}". Use bullet points for features, and emotional language for benefits.`;
                break;
            case 'ad_copy':
                systemPrompt = `Generate 3 variations of high-converting Instagram/Facebook ad copy for: "${prompt}". Include a hook, body text, and a compelling CTA.`;
                break;
            default:
                systemPrompt = `Generate content for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'ecommerce_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Advertising Tools
export const generateAdsResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, platform } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Generate high-converting ${platform} ad copy and targeting suggestions for: "${prompt}". Include a hook, main benefit, and CTR-focused CTA.`, },],
            temperature: 0.8,
            max_tokens: 1500,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'ads_' + platform})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Business Tools
export const generateBusinessResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'competitive_landscape':
                systemPrompt = `Analyze the competitive landscape for: "${prompt}". Identify top competitors, their strengths/weaknesses (simulated), and unique market opportunities or gaps.`;
                break;
            case 'brand_strategy':
                systemPrompt = `Develop a comprehensive brand strategy for: "${prompt}". Include brand mission, voice/tone, value proposition, and key messaging pillars.`;
                break;
            case 'business_model':
                systemPrompt = `Generate a Business Model Canvas (detailed list) for: "${prompt}". Cover customer segments, revenue streams, cost structure, and unique value proposition.`;
                break;
            case 'business_idea':
                systemPrompt = `Generate 5 creative business ideas based on: "${prompt}". For each, provide a brief execution plan and potential monetization strategy.`;
                break;
            case 'persona_generator':
                systemPrompt = `Architect a detailed user persona for: "${prompt}". Include demographics, psychographics, pain points, motivations, and a "day in the life" summary.`;
                break;
            case 'trend_analysis':
                systemPrompt = `Perform a trend analysis for the niche: "${prompt}". Identify current shifts, emerging technologies, and future predictions for the next 12-24 months.`;
                break;
            case 'slogan_generator':
                systemPrompt = `Generate 15 catchy, memorable slogans and taglines for: "${prompt}". Focus on various brand personalities (e.g. professional, funny, minimalism).`;
                break;
            default:
                systemPrompt = `Perform a business analysis for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'business_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Product Tools
export const generateProductResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'prd':
            case 'prd_generator':
                systemPrompt = `Write a detailed Product Requirements Document (PRD) for: "${prompt}". Include problem statement, user stories, functional requirements, and success metrics.`;
                break;
            case 'product_positioning':
                systemPrompt = `Craft a product positioning statement and framework for: "${prompt}". Explain why it is different and better than alternatives for your specific target.`;
                break;
            case 'demo_script':
                systemPrompt = `Write a compelling 5-minute product demo script for: "${prompt}". Focus on showing a powerful "aha" moment and solving a core user problem.`;
                break;
            case 'product_roadmap':
                systemPrompt = `Create a high-level product roadmap for: "${prompt}". Divide it into Now, Next, and Later phases with key feature focus for each.`;
                break;
            case 'implementation_plan':
                systemPrompt = `Outline a step-by-step project implementation plan for building: "${prompt}". Include development phases, resource needs, and potential risks with mitigations.`;
                break;
            default:
                systemPrompt = `Perform a product strategy analysis for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'product_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Code Tools
export const generateCodeResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, action } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Perform the following code action: "${action}" on this code/requirement: "${prompt}". Explain the changes if applicable.`, },],
            temperature: 0.3,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'code_' + action})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// HR Tools
export const generateHRResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'performance_appraisal':
                systemPrompt = `Draft a professional performance appraisal letter for an employee based on: "${prompt}". Acknowledge achievements, areas for growth, and annual performance.`;
                break;
            case 'relieving_letter':
                systemPrompt = `Draft a formal relieving letter for an employee who resigned: "${prompt}". Confirm the resignation acceptance and last working day.`;
                break;
            case 'ice_breaker':
                systemPrompt = `Generate 5 engaging ice-breaker questions for a workplace setting about: "${prompt}". Focus on team building and smoother introductions.`;
                break;
            case 'recognition_letter':
                systemPrompt = `Write a professional recognition letter celebrating an employee's achievement in: "${prompt}". Express corporate gratitude and celebration.`;
                break;
            case 'growth_plan':
                systemPrompt = `Develop a tailored employee growth and skill development plan for: "${prompt}". Focus on career pathing and retention.`;
                break;
            case 'performance_review':
                systemPrompt = `Generate insightful, constructive, and fair performance review feedback for: "${prompt}". Focus on balanced professional development.`;
                break;
            case 'candidate_reach_out':
                systemPrompt = `Draft a professional and enticing email to reach out to a potential candidate for: "${prompt}". Focus on employer branding and specific interest.`;
                break;
            case 'fun_friday':
                systemPrompt = `Generate 5 creative and fun ideas for a company "Fun Friday" or team event about: "${prompt}". Focus on engagement and morale.`;
                break;
            case 'interview_feedback':
                systemPrompt = `Analyze an interview and provide structured feedback and assessment for: "${prompt}". Help make the hiring decision easier with specific notes.`;
                break;
            case 'interview_assessment':
                systemPrompt = `Build a targeted questionnaire for a job interview assessment for: "${prompt}". Include behavioral and technical evaluation points.`;
                break;
            case 'exit_interview':
                systemPrompt = `Generate 10 insightful exit interview questions for: "${prompt}". Focus on understanding employee reasons and improving retention.`;
                break;
            case 'referral_email':
                systemPrompt = `Craft an effective and professional employee referral email asking for talent for: "${prompt}". Emphasize team culture and reward.`;
                break;
            case 'employee_survey':
                systemPrompt = `Generate a comprehensive survey questionnaire for employees regarding: "${prompt}". Focus on gathering actionable company feedback.`;
                break;
            case 'job_rejection':
                systemPrompt = `Draft a kind, firm, and professional job rejection email for a candidate who applied for: "${prompt}". Maintain positive brand reputation.`;
                break;
            case 'onboarding_email':
                systemPrompt = `Write a welcoming onboarding process email for a new hire starting: "${prompt}". Include initial steps and cultural warm-up.`;
                break;
            case 'confirmation_email':
                systemPrompt = `Draft an official employee confirmation email confirming the hiring and start date for: "${prompt}". Include essential policy pointers.`;
                break;
            case 'interview_scheduling':
                systemPrompt = `Write a professional email to schedule an interview with a candidate for: "${prompt}". Provide multiple slots and clear instructions.`;
                break;
            case 'job_description':
                systemPrompt = `Craft a comprehensive and attractive job description for LinkedIn/Job boards for the role: "${prompt}". Include requirements, perks, and about us.`;
                break;
            default:
                systemPrompt = `Perform an HR-related writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'hr_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Support & FAQ Tools
export const generateSupportResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'caller_prompt':
                systemPrompt = `Architect a customized system prompt for an AI voice caller assistant dealing with: "${prompt}". Define personality, protocol, and goal.`;
                break;
            case 'user_manual':
                systemPrompt = `Create a user-friendly manual clearly explaining how to use: "${prompt}". Focus on step-by-step clarity and troubleshooting.`;
                break;
            case 'support_docs':
                systemPrompt = `Draft detailed and helpful support documentation for: "${prompt}". Cover core features, edge cases, and typical user hurdles.`;
                break;
            case 'quality_audit':
                systemPrompt = `Generate a quality audit form or checklist to evaluate team performance regarding: "${prompt}". Focus on meeting high standards.`;
                break;
            case 'faq':
                systemPrompt = `Generate 10 tailored, search-friendly FAQ questions and answers for: "${prompt}". Focus on the most likely customer concerns.`;
                break;
            case 'review_response':
                systemPrompt = `Draft a professional and empathetic response to a customer review for: "${prompt}". Address both positive and negative sentiment appropriately.`;
                break;
            case 'customer_objections':
                systemPrompt = `Create personalized and empathetic responses to common customer objections regarding: "${prompt}". Turn no into yes.`;
                break;
            case 'canned_responses':
                systemPrompt = `Generate 5 professional canned responses/snippets for support agents dealing with: "${prompt}". Focus on speed and clarity.`;
                break;
            case 'support_call_script':
                systemPrompt = `Write an effective script for a customer support agent assisting with: "${prompt}". Focus on empathetic resolution and follow-up.`;
                break;
            case 'call_scripts':
                systemPrompt = `Craft a professional outbound or inbound call script for: "${prompt}". Define the opening, discovery, and closing.`;
                break;
            case 'transactional_emails':
                systemPrompt = `Draft tailored transactional emails (receipt, order confirmation, password reset) for: "${prompt}". Focus on clarity and brand trust.`;
                break;
            default:
                systemPrompt = `Perform a customer support writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'support_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Quiz & Education Tools
export const generateQuizResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'emoji_puzzle':
                systemPrompt = `Generate fun and challenging emoji-based puzzles based on: "${prompt}". Focus on movie titles, landmarks, or common items. Provide answers separately.`;
                break;
            case 'two_option':
                systemPrompt = `Generate a high-quality 10-question quiz with 2 options per question about: "${prompt}". Provide correct answers.`;
                break;
            case 'would_you_rather':
                systemPrompt = `Generate 10 tailored "Would You Rather" questions related to: "${prompt}". Focus on interesting, funny, or deep moral dilemmas.`;
                break;
            case 'mcq':
                systemPrompt = `Generate a 10-question multiple choice quiz (MCQ) for: "${prompt}". Include 4 options per question and indicate the correct answer.`;
                break;
            case 'full_quiz':
                systemPrompt = `Generate a comprehensive quiz about: "${prompt}" with mixed question types (true/false, MCQ, short answer). Include an answer key.`;
                break;
            case 'module_content':
                systemPrompt = `Architect structured course content for a module about: "${prompt}". Include lessons, key concepts, and summaries.`;
                break;
            case 'course_overview':
                systemPrompt = `Generate a professional course overview for: "${prompt}". Include course title, description, objectives, and high-level curriculum outline.`;
                break;
            case 'curriculum_design':
                systemPrompt = `Design a tailored educational curriculum based on: "${prompt}". Include learning levels, weekly goals, and assessment strategies.`;
                break;
            case 'lesson_plan':
                systemPrompt = `Create a detailed and structured lesson plan for: "${prompt}". Include objectives, materials, timed activities, and assessment.`;
                break;
            case 'lesson_content':
                systemPrompt = `Generate in-depth, engaging content for an educational lesson about: "${prompt}". Use an informative yet friendly tone.`;
                break;
            case 'worksheet':
                systemPrompt = `Create a high-quality educational worksheet with exercises and questions for: "${prompt}". Suitable for assessment or practice.`;
                break;
            case 'reading_passage':
                systemPrompt = `Generate an engaging reading passage intended for literacy and comprehension on: "${prompt}". Suitable for students.`;
                break;
            default:
                systemPrompt = `Perform an educational writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'quiz_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Filmmaking & Media Tools
export const generateFilmmakingResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'animation_breakdown':
                systemPrompt = `Break down an animation script for: "${prompt}" into detailed scenes, shots, camera-ready prompts, and stage directions for animators.`;
                break;
            case 'character_gen':
                systemPrompt = `Generate detailed character and background image prompts for: "${prompt}". Focus on consistency, style (Pixar/Disney/etc.), and visual cues.`;
                break;
            case 'animation_story':
                systemPrompt = `Transform a basic idea into a fully structured, professional animation script for: "${prompt}". Include dialogue and visual cues.`;
                break;
            case 'animation_ideas':
                systemPrompt = `Generate 5 creative and fun animation story ideas based on the theme: "${prompt}". Focus on child/teen engagement.`;
                break;
            case 'music_video_prompts':
                systemPrompt = `Generate engaging video scene prompts based on these lyrics: "${prompt}". Focus on creating a narrative visual experience.`;
                break;
            case 'historical_facts':
                systemPrompt = `Write a fun and fascinating Instagram Reels script about historical facts related to: "${prompt}". Focus on a hook and snappy pacing.`;
                break;
            case 'movie_trailer':
                systemPrompt = `Draft a high-impact movie trailer script for a film about: "${prompt}". Focus on the "epic voiceover" style and key highlights.`;
                break;
            case 'film_image_prompts':
                systemPrompt = `Translate this script/scene into vivid image prompts for high-fidelity film production: "${prompt}". Include lighting and camera details.`;
                break;
            case 'film_script_writer':
                systemPrompt = `Write a production-ready film script for: "${prompt}". Include expressive scenes and concise, character-driven dialogues.`;
                break;
            case 'song_lyrics':
                systemPrompt = `Generate catchy and meaningful song lyrics with a clear narrative structure based on: "${prompt}".`;
                break;
            case 'scene_script':
                systemPrompt = `Write a clear and detailed screenplay for a specific movie scene about: "${prompt}". Maintain consistent story flow.`;
                break;
            case 'scene_list':
                systemPrompt = `Break a screenplay or idea into 30-40 clear scenes for: "${prompt}". Ensure smooth narrative structure and pacing.`;
                break;
            case 'beat_sheet':
                systemPrompt = `Organize a movie plot into a clear beat sheet for: "${prompt}". Follow a traditional 3-act structure.`;
                break;
            case 'character_development':
                systemPrompt = `Create a deep and engaging character profile for: "${prompt}". Include name, personality, motivation, and flaws.`;
                break;
            case 'act_breakdown':
                systemPrompt = `Break down the movie idea for: "${prompt}" into 3 structured acts using the Story Circle or similar framework.`;
                break;
            case 'synopsis':
                systemPrompt = `Write an engaging and snappy movie synopsis for: "${prompt}" that captures the essence and excitement of the film.`;
                break;
            case 'logline':
                systemPrompt = `Craft a catchy 1-2 sentence logline for a film about: "${prompt}" that grabs a producer's attention.`;
                break;
            default:
                systemPrompt = `Perform a filmmaking-related writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.8,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'film_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Sales Tools
export const generateSalesResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'prospect_research':
                systemPrompt = `Provide a step-by-step approach to research and engage potential customers for: "${prompt}". Focus on identifying pain points and fit.`;
                break;
            case 'elevator_pitch':
                systemPrompt = `Draft a high-impact, 30-second elevator pitch articulating the core value of: "${prompt}". Focus on clarity and hook.`;
                break;
            case 'sales_process':
                systemPrompt = `Develop a strategic sales process and funnel for: "${prompt}". Define stages from lead gen to closing and retention.`;
                break;
            default:
                systemPrompt = `Perform a sales-related writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'sales_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Academic & Research Tools
export const generateAcademicResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, type } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        let systemPrompt = "";
        switch (type) {
            case 'scientific_report':
                systemPrompt = `Draft a structured scientific report about: "${prompt}". Include abstract, introduction, methodology (simulated), results, and conclusion.`;
                break;
            case 'project_proposal':
                systemPrompt = `Write a professional and persuasive project or research proposal for: "${prompt}". Focus on importance, roadmap, and outcomes.`;
                break;
            case 'report_assistant':
                systemPrompt = `Draft a professional and detailed report regarding: "${prompt}". Ensure formal structure and clear data presentation.`;
                break;
            case 'homework_help':
                systemPrompt = `Provide a clear, simple explanation and assistance for homework regarding: "${prompt}". Focus on understanding and learning.`;
                break;
            case 'math_solver':
                systemPrompt = `Provide a step-by-step solution and clear explanation for this math problem or concept: "${prompt}". Focus on the logic.`;
                break;
            case 'study_assistant':
                systemPrompt = `Generate organized study notes, summaries, and key points for a student studying: "${prompt}". Focus on academic retention.`;
                break;
            case 'research_assistant':
                systemPrompt = `Perform in-depth research assistance for: "${prompt}". Synthesize key information into a professional draft.`;
                break;
            case 'grammar_style':
                systemPrompt = `Correct the grammar and improve the professional writing style of the following text: "${prompt}". Focus on academic tone.`;
                break;
            case 'content_summarizer':
                systemPrompt = `Summarize and simplify the following complex content into clear, academic highlights: "${prompt}".`;
                break;
            default:
                systemPrompt = `Perform an academic writing task for: ${prompt}`;
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: systemPrompt },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'academic_' + type})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}

// Marketing & Writing Assistant
export const generateWritingAssistantResponse = async (req, res) => {
    try {
        const { userId } = req.auth;
        const { prompt, tool } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-2.0-flash',
            messages: [{ role: "user", content: `Act as a professional assistant and perform this task: "${tool}" for this topic/input: "${prompt}".`, },],
            temperature: 0.7,
            max_tokens: 2000,
        });

        const content = response.choices[0].message.content
        await sql`INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, ${prompt}, ${content}, ${'writing_' + tool})`;
        if (plan !== 'premium') await clerkClient.users.updateUserMetadata(userId, { privateMetadata: { free_usage: free_usage + 1 } });
        res.json({ success: true, content })
    } catch (error) { res.json({ success: false, message: error.message }) }
}





