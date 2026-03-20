import express from 'express'
import { auth } from '../middlewares/auth.js'
import { generateArticle, generateBlogTitle, generateBookTitle, generateImage, removeImageBackground, removeImageObject, resumeReview, generateBlogTopicIdeas, generateImageBrief, generateBlogContent, generateBlogOutline, generateHumanBlog, generateSeoBlog, generateAdvancedBlog, rewriteArticleKeywords, generateQuickBlog, generateBlogCalendar, generateYTScriptOutline, generateYTHookIntro, generateYTResearchQuestions, generateYTAudienceAnalysis, generateFunnyShortScript, generateVideoIntroScript, generatePodcastScript, generateViralShortsScript, generateYTAllInOne, generateYTScript, generateYTPlanner, generateYTTags, generateExplainerScript, generateShortsCreator, generateDescriptionTags, generateYTQuickScript, generateTitleThumb, generateTimestamps, rewriteArticle, paraphraseContent, rewriteExtreme, rewritePlagiarismFree, generateKeywordCluster, generateSeoGuide, generateQuoraAnswer, generateTopicalMap, generateMetaTags, generateInstaBio, generateSocialCalendar, generateReplies, generateMotivationalPost, generateTikTokCaption, generateEcommerceResponse, generateAdsResponse, generateCodeResponse, generateWritingAssistantResponse } from '../controllers/aiController.js'
import { upload } from '../configs/multer.js'

const aiRouter = express.Router()

aiRouter.post('/write-article', auth, generateArticle)
aiRouter.post('/blog-titles', auth, generateBlogTitle)
aiRouter.post('/book-titles', auth, generateBookTitle)
aiRouter.post('/generate-images', auth, generateImage)
aiRouter.post('/remove-image-background', auth, upload.single('image'), removeImageBackground)
aiRouter.post('/remove-image-object', auth, upload.single('image'), removeImageObject)
aiRouter.post('/resume-review', auth, upload.single('resume'), resumeReview)
aiRouter.post('/blog-topic-ideas', auth, generateBlogTopicIdeas)
aiRouter.post('/image-brief-blog', auth, generateImageBrief)
aiRouter.post('/blog-content', auth, generateBlogContent)
aiRouter.post('/blog-outline', auth, generateBlogOutline)
aiRouter.post('/human-blog-post', auth, generateHumanBlog)
aiRouter.post('/seo-blog-post', auth, generateSeoBlog)
aiRouter.post('/advanced-blog-post', auth, generateAdvancedBlog)
aiRouter.post('/rewrite-with-keywords', auth, rewriteArticleKeywords)
aiRouter.post('/quick-blog-post', auth, generateQuickBlog)
aiRouter.post('/blog-calendar', auth, generateBlogCalendar)

// YouTube & Scripting Routes
aiRouter.post('/yt-script-outline', auth, generateYTScriptOutline)
aiRouter.post('/yt-hook-intro', auth, generateYTHookIntro)
aiRouter.post('/yt-research-questions', auth, generateYTResearchQuestions)
aiRouter.post('/yt-audience-analysis', auth, generateYTAudienceAnalysis)
aiRouter.post('/funny-short-script', auth, generateFunnyShortScript)
aiRouter.post('/video-intro-script', auth, generateVideoIntroScript)
aiRouter.post('/podcast-script', auth, generatePodcastScript)
aiRouter.post('/viral-shorts-reels', auth, generateViralShortsScript)

// Extended YouTube & Planning Routes
aiRouter.post('/yt-all-in-one', auth, generateYTAllInOne)
aiRouter.post('/yt-script-generator', auth, generateYTScript)
aiRouter.post('/yt-content-planner', auth, generateYTPlanner)
aiRouter.post('/yt-tag-generator', auth, generateYTTags)
aiRouter.post('/yt-explainer-script', auth, generateExplainerScript)
aiRouter.post('/yt-shorts-reels-creator', auth, generateShortsCreator)
aiRouter.post('/yt-description-tags', auth, generateDescriptionTags)
aiRouter.post('/yt-quick-script', auth, generateYTQuickScript)
aiRouter.post('/yt-title-thumb', auth, generateTitleThumb)
aiRouter.post('/yt-timestamps', auth, generateTimestamps)

// Rewriting Routes
aiRouter.post('/rewrite-article', auth, rewriteArticle)
aiRouter.post('/paraphrase', auth, paraphraseContent)
aiRouter.post('/rewrite-extreme', auth, rewriteExtreme)
aiRouter.post('/rewrite-plagiarism-free', auth, rewritePlagiarismFree)

// SEO Routes
aiRouter.post('/keyword-cluster', auth, generateKeywordCluster)
aiRouter.post('/seo-guide', auth, generateSeoGuide)
aiRouter.post('/quora-answer', auth, generateQuoraAnswer)
aiRouter.post('/topical-map', auth, generateTopicalMap)
aiRouter.post('/meta-tags', auth, generateMetaTags)

// Social Media Routes
aiRouter.post('/insta-bio', auth, generateInstaBio)
aiRouter.post('/social-calendar', auth, generateSocialCalendar)
aiRouter.post('/social-replies', auth, generateReplies)
aiRouter.post('/motivational-post', auth, generateMotivationalPost)
aiRouter.post('/tiktok-caption', auth, generateTikTokCaption)
aiRouter.post('/ecommerce', auth, generateEcommerceResponse)
aiRouter.post('/ads', auth, generateAdsResponse)
aiRouter.post('/code', auth, generateCodeResponse)
aiRouter.post('/writing-assistant', auth, generateWritingAssistantResponse)

export default aiRouter