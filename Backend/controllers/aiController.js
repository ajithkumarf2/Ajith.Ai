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
const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

// Generate Article
export const generateArticle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, length } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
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
        const { userId } = req.auth();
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
        const { userId } = req.auth();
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
        const { userId } = req.auth();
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
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        // premium
        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: 'Limit reached. Upgrade to continue.' })
        }

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt, keywords } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt, keywords } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt, platform } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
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
            model: 'gemini-1.5-flash',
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
        const { userId } = req.auth();
        const { prompt, platform } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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

// Code Tools
export const generateCodeResponse = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, action } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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

// Marketing & Writing Assistant
export const generateWritingAssistantResponse = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, tool } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;
        if (plan !== 'premium' && free_usage >= 10) return res.json({ success: false, message: 'Limit reached.' });

        const response = await AI.chat.completions.create({
            model: 'gemini-1.5-flash',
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



