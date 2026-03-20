import logo from "./logo.svg";
import user_group from "./user_group.png";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import profile_img_1 from "./profile_img_1.png";
import arrow_icon from "./arrow_icon.svg";
import { SquarePen, Hash, Image, Eraser, Scissors, FileText, Atom, ImagePlus, FilePen, Pencil, PenTool, PencilRuler, NotebookPenIcon, NotepadTextDashed, Calendar1, SquareMenu, BringToFront, SearchIcon, ChartColumn, Smile, Droplet, MicIcon, VideoIcon, Mail, Instagram, Calendar, Facebook, Link, Twitter, Target, TablePropertiesIcon, LucideParkingMeter, ImageIcon, ImagePlay, BrainCog, BrainCircuit, MessageSquareDotIcon, SunSnowIcon, Album, ArrowDownUp, MapPinPlusInsideIcon, Lightbulb, ShoppingBasketIcon, NotebookText, TicketCheckIcon, Linkedin, Laptop2, Code2, Dock, Bug, ActivitySquareIcon, PersonStandingIcon, House, Rocket, Sparkles, ShoppingBag, Video, Users, RefreshCw, BellRing, ShoppingCart, Layout, Music, Search, SquareCode, Mic, MessageCircle, Map, Workflow, FileCode, Tv2, TrendingUp, Gavel, BarChart3, Flag, LayoutGrid, Zap, BookOpen, FastForward, HeartHandshake, ShieldCheck, Star, Globe, Briefcase, Dumbbell, ChefHat, Wallet, Salad, Languages, CheckCircle, Calculator, Youtube, Tags, Puzzle, ListChecks, MessageSquare, LayoutTemplate, ClipboardList, GraduationCap, BookOpenCheck, FileSearch, HelpingHand, StickyNote, Microscope, Feather, Minimize2, FilePlus, FileCheck, LogOut, Award, UserCheck, UserPlus, PartyPopper, XCircle, Book, LifeBuoy, ClipboardCheck, HelpCircle, PhoneIncoming, Clapperboard, Camera, Share2 } from 'lucide-react'
import ai_gen_img_1 from "./ai_gen_img_1.png";
import ai_gen_img_2 from "./ai_gen_img_2.png";
import ai_gen_img_3 from "./ai_gen_img_3.png";

export const assets = {
    logo,
    user_group,
    star_icon,
    star_dull_icon,
    profile_img_1,
    arrow_icon,
};

export const AiToolCategories = [
    'Blog Workflow',
    'Blog Tools',
    'YouTube Tools',
    'Rewriting Tools',
    'SEO Tools',
    'Writing Assistant',
    'Social Media Tools',
    'Image Prompts',
    'E-commerce Tools',
    'Advertising Tools',
    'Code Tools',
    'Marketing Tools',
    'Book Writing',
    'Product Management',
    'Business',
    'Website Content',
    'E-mail Tools',
    '2D Animation',
    '3D Animation',
    'Movie Script Writing Tool',
    'Idea Generation',
    'Personal Tools',
    'Education Tools',
    'Quiz',
    'Academic & Research',
    'HR Tools',
    'Support Tools',
    'Sales Tools',
    'AI Film-Making Tools',
    'Marketing Models',
    'Extras',
]

export const AiToolsData = [
    {
        title: 'AI Article Writer',
        description: 'Generate high-quality, engaging articles on any topic with our AI writing technology.',
        Icon: SquarePen,
        bg: { from: '#3588F2', to: '#0BB0D7' },
        path: '/ai/write-article',
        category: 'Blog Workflow'
    },
    {
        title: 'Blog Title Generator',
        description: 'Find the perfect, catchy title for your blog posts with our AI-powered generator.',
        Icon: Hash,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/blog-titles',
        category: 'Blog Workflow'
    },
    {
        title: 'Book Title Generator',
        description: 'Generate compelling book title ideas across genres like mystery, sci-fi, romance, and historical fiction.',
        Icon: NotebookText,
        bg: { from: '#4E8CF2', to: '#6E49F1' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'AI Image Generation',
        description: 'Create stunning visuals with our AI image generation tool, Experience the power of AI ',
        Icon: Image,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/generate-images',
        category: 'Image Prompts'
    },
    {
        title: 'Background Removal',
        description: 'Effortlessly remove backgrounds from your images with our AI-driven tool.',
        Icon: Eraser,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/remove-background',
        category: 'Image Prompts'
    },
    {
        title: 'Object Removal',
        description: 'Remove unwanted objects from your images seamlessly with our AI object removal tool.',
        Icon: Scissors,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/remove-object',
        category: 'Image Prompts'
    },
    {
        title: 'Resume Reviewer',
        description: 'Get your resume reviewed by AI to improve your chances of landing your dream job.',
        Icon: FileText,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/review-resume',
        category: 'Business'
    },
    {
        title: 'Blog topic Ideas',
        description: 'Generate creative and SEO-friendly topic ideas for your next blog post.',
        Icon: Atom,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/blog-topic-ideas',
        category: 'Blog Workflow'
    },
    {
        title: 'Image Brief for Blog',
        description: 'Get detailed descriptions and prompts for the perfect visuals to accompany your blog posts.',
        Icon: ImagePlus,
        bg: { from: '#3d3b3b', to: '#70b712' },
        path: '/ai/image-brief-blog',
        category: 'Blog Workflow'
    },
    {
        title: 'Blog Content',
        description: 'Transform your outlines into high-quality, engaging blog articles with a natural flow.',
        Icon: FileText,
        bg: { from: '#e5d7f1', to: '#333838' },
        path: '/ai/blog-content',
        category: 'Blog Workflow'
    },
    {
        title: 'Blog Outline',
        description: 'Create detailed structural blueprints for your blog posts with ease.',
        Icon: FilePen,
        bg: { from: '#ec161680', to: '#12B7AC' },
        path: '/ai/blog-outline',
        category: 'Blog Workflow'
    },
    {
        title: 'Human Written blog post',
        description: 'Generate blog posts that bypass AI detectors and sound incredibly natural and conversational.',
        Icon: Pencil,
        bg: { from: '#289649', to: '#12B7AC' },
        path: '/ai/human-blog-post',
        category: 'Blog Tools'
    },
    {
        title: 'SEO-Optimized blog post',
        description: 'Generate high-ranking blog posts with optimized H-tags and keyword integration.',
        Icon: PenTool,
        bg: { from: '#af94ee', to: '#88cec7' },
        path: '/ai/seo-blog-post',
        category: 'Blog Tools'
    },
    {
        title: 'Advanced Blog post',
        description: 'Create deep-dive, professional content with FAQs and key takeaways.',
        Icon: PencilRuler,
        bg: { from: '#F04A3C', to: '#12B7AC' },
        path: '/ai/advanced-blog-post',
        category: 'Blog Tools'
    },
    {
        title: 'Rewrite Article with Keywords',
        description: 'Update existing articles with new target keywords while improving readability.',
        Icon: NotebookPenIcon,
        bg: { from: '#7b87f1', to: '#e276ac' },
        path: '/ai/rewrite-with-keywords',
        category: 'Blog Tools'
    },
    {
        title: 'Quick 1-Click Blog post',
        description: 'Get a ready-to-publish short blog post instantly from a single topic.',
        Icon: NotepadTextDashed,
        bg: { from: '#78e79a', to: '#12B7AC' },
        path: '/ai/quick-blog-post',
        category: 'Blog Tools'
    },
    {
        title: 'Blog Content Calendar',
        description: 'Plan your entire month of blogging with titles and keyword strategies.',
        Icon: Calendar1,
        bg: { from: '#ec77cf', to: '#dcebea' },
        path: '/ai/blog-calendar',
        category: 'Blog Tools'
    },
    {
        title: 'YT Script Outline Generator',
        description: 'Build a solid foundation for your next viral video with structured outlines.',
        Icon: SquareMenu,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/yt-script-outline',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Hook & Intro Maker',
        description: 'Generate high-impact hooks and intro scripts to maximize viewer retention.',
        Icon: BringToFront,
        bg: { from: '#e6d4d3', to: '#db9b47' },
        path: '/ai/yt-hook-intro',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Research Questions',
        description: 'Find unique angles and investigative facts to make your video content stand out.',
        Icon: SearchIcon,
        bg: { from: '#b081db', to: '#ee76a4' },
        path: '/ai/yt-research-questions',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Audience Analysis',
        description: 'Identify your target audience demographics and pain points for better targeting.',
        Icon: ChartColumn,
        bg: { from: '#e6d4d3', to: '#160b46' },
        path: '/ai/yt-audience-analysis',
        category: 'YouTube Tools'
    },
    {
        title: 'Funny Short Script Generator',
        description: 'Create witty, relatable scripts for Shorts, TikTok, and Reels skits.',
        Icon: Smile,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/funny-short-script',
        category: 'YouTube Tools'
    },
    {
        title: 'Video Intro Script Creator',
        description: 'Tailored intro concepts for high-energy, pro, or curiosity-driven video starts.',
        Icon: Droplet,
        bg: { from: '#80bb12', to: '#cef574' },
        path: '/ai/video-intro-script',
        category: 'YouTube Tools'
    },
    {
        title: 'Script For Podcasting',
        description: 'Generate professional podcast scripts with intros, segments, and outros.',
        Icon: MicIcon,
        bg: { from: '#ce3939', to: '#ee82a2' },
        path: '/ai/script-podcasting',
        category: 'YouTube Tools'
    },
    {
        title: 'Viral Shorts/Reels Script',
        description: 'Write high-retention scripts for short-form viral video content.',
        Icon: VideoIcon,
        bg: { from: '#f011a6', to: '#9682ee' },
        path: '/ai/viral-shorts-reels',
        category: 'YouTube Tools'
    },
    {
        title: 'All in one YT content',
        description: 'Complete YouTube package: Titles, Descriptions, Tags, and Scripts.',
        Icon: Pencil,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/yt-all-in-one',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Script Generator',
        description: 'Generate complete scripts for your YouTube videos with timestamps and titles.',
        Icon: Video,
        bg: { from: '#FF4D4D', to: '#FF9999' },
        path: '/ai/yt-script-generator',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Content Planner',
        description: 'Plan your YouTube channel content strategy for maximum growth.',
        Icon: Calendar,
        bg: { from: '#3498db', to: '#5dade2' },
        path: '/ai/yt-content-planner',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Tag Generator',
        description: 'Generate SEO-optimized tags for your YouTube videos to improve visibility.',
        Icon: Hash,
        bg: { from: '#e67e22', to: '#f39c12' },
        path: '/ai/yt-tag-generator',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Explainer Script',
        description: 'Create engaging scripts for educational or technical explainer videos.',
        Icon: FileText,
        bg: { from: '#27ae60', to: '#2ecc71' },
        path: '/ai/yt-explainer-script',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Shorts/Reels Creator',
        description: 'Generate quick scripts specifically designed for short-form viral content.',
        Icon: VideoIcon,
        bg: { from: '#8e44ad', to: '#9b59b6' },
        path: '/ai/yt-shorts-reels-creator',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Description & Tags',
        description: 'Create high-CTR descriptions and keyword-rich tags for your videos.',
        Icon: NotepadTextDashed,
        bg: { from: '#16a085', to: '#1abc9c' },
        path: '/ai/yt-description-tags',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Script Creator',
        description: 'Professional script-writing tool with scene breakdowns and dialogue.',
        Icon: PenTool,
        bg: { from: '#2980b9', to: '#3498db' },
        path: '/ai/yt-script-creator',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Title & Thumbnail',
        description: 'Generate viral title ideas and thumbnail design concepts.',
        Icon: ImageIcon,
        bg: { from: '#f1c40f', to: '#f39c12' },
        path: '/ai/yt-title-thumbnail',
        category: 'YouTube Tools'
    },
    {
        title: 'YT Timestamps',
        description: 'Automatically generate organized timestamps for your long-form videos.',
        Icon: Calendar1,
        bg: { from: '#d35400', to: '#e67e22' },
        path: '/ai/yt-timestamps',
        category: 'YouTube Tools'
    },

    {
        title: 'Rewrite Article',
        description: 'Improve the flow and tone of any article while keeping the core message intact.',
        Icon: FileText,
        bg: { from: '#B153EA', to: '#E549A4' },
        path: '/ai/rewrite-article',
        category: 'Rewriting Tools'
    },
    {
        title: 'Paraphrasing Content',
        description: 'Give any content a fresh perspective and unique voice without changing the meaning.',
        Icon: Pencil,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/paraphrase',
        category: 'Rewriting Tools'
    },
    {
        title: 'Rewrite Article (Extreme AI)',
        description: 'Completely transform the style and structure of your text using advanced AI logic.',
        Icon: Sparkles,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/rewrite-extreme',
        category: 'Rewriting Tools'
    },
    {
        title: 'Rewrite Article (Plagiarism Free)',
        description: 'Ensure your content is 100% original and professionally written for any audience.',
        Icon: Scissors,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/rewrite-plagiarism-free',
        category: 'Rewriting Tools'
    },
    {
        title: 'Keyword Ranking Guidelines',
        description: 'Get a professional step-by-step checklist to rank your page for any target keyword.',
        Icon: ActivitySquareIcon,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/seo-guide',
        category: 'SEO Tools'
    },
    {
        title: 'Keyword Clustering - PRO',
        description: 'Organize your keyword research into logical clusters and identify search intent.',
        Icon: Atom,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/keyword-cluster',
        category: 'SEO Tools'
    },
    {
        title: 'On-Page SEO Guide',
        description: 'Generate a complete on-page SEO checklist for any topic, including tags and links.',
        Icon: Layout,
        bg: { from: '#3d3b3b', to: '#70b712' },
        path: '/ai/seo-guide',
        category: 'SEO Tools'
    },
    {
        title: 'Long-tail Keyword Generator',
        description: 'Discover low-competition, high-intent keywords to boost your search rankings.',
        Icon: Search,
        bg: { from: '#e5d7f1', to: '#333838' },
        path: '/ai/seo-blog-post',
        category: 'SEO Tools'
    },
    {
        title: 'Quora Answer',
        description: 'Write helpful and engaging Quora answers to build authority and drive traffic.',
        Icon: MessageCircle,
        bg: { from: '#ec161680', to: '#12B7AC' },
        path: '/ai/quora-answer',
        category: 'SEO Tools'
    },
    {
        title: 'Clickbait Title Generator',
        description: 'Create high-CTR headlines designed to grab immediate attention.',
        Icon: Sparkles,
        bg: { from: '#289649', to: '#12B7AC' },
        path: '/ai/blog-titles',
        category: 'SEO Tools'
    },
    {
        title: 'Create Topical Map',
        description: 'Map out the content pillars needed to dominate your niche with topical authority.',
        Icon: Map,
        bg: { from: '#af94ee', to: '#88cec7' },
        path: '/ai/topical-map',
        category: 'SEO Tools'
    },
    {
        title: 'Meta Title and Description',
        description: 'Generate perfectly sized meta tags to improve your search visibility.',
        Icon: PencilRuler,
        bg: { from: '#F04A3C', to: '#12B7AC' },
        path: '/ai/meta-tags',
        category: 'SEO Tools'
    },
    {
        title: 'AI Research Paper Writer',
        description: 'Draft structured academic or professional research papers with ease.',
        Icon: Mail,
        bg: { from: '#7b87f1', to: '#e276ac' },
        path: '/ai/research-paper',
        category: 'Writing Assistant'
    },
    {
        title: 'Kids Video Script Generator',
        description: 'Create engaging and educational scripts for children’s video content.',
        Icon: NotepadTextDashed,
        bg: { from: '#78e79a', to: '#12B7AC' },
        path: '/ai/kids-script-generator',
        category: 'Writing Assistant'
    },
    {
        title: 'Whiteboard Animation Script',
        description: 'Detailed scripts optimized for whiteboard and explainer animation styles.',
        Icon: Calendar1,
        bg: { from: '#ec77cf', to: '#dcebea' },
        path: '/ai/whiteboard-animation-script',
        category: 'Writing Assistant'
    },
    {
        title: 'Script for Live Streaming',
        description: 'Keep your live audience engaged with structured stream outlines and cues.',
        Icon: SquareMenu,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/live-stream-script',
        category: 'Writing Assistant'
    },
    {
        title: 'Script for Television Broadcast',
        description: 'Professional-grade scripts for news, interviews, or TV broadcast segments.',
        Icon: BringToFront,
        bg: { from: '#e6d4d3', to: '#db9b47' },
        path: '/ai/tv-broadcast-script',
        category: 'Writing Assistant'
    },
    {
        title: 'Content Simplifier',
        description: 'Break down complex topics into easy-to-understand, simple language.',
        Icon: SearchIcon,
        bg: { from: '#b081db', to: '#ee76a4' },
        path: '/ai/content-simplifier',
        category: 'Writing Assistant'
    },
    {
        title: 'Quotes Generator',
        description: 'Find the perfect words for any occasion with AI-generated custom quotes.',
        Icon: ChartColumn,
        bg: { from: '#e6d4d3', to: '#160b46' },
        path: '/ai/quotes-generator',
        category: 'Writing Assistant'
    },
    {
        title: 'Text Improver',
        description: 'Polish your existing text for better grammar, flow, and professional tone.',
        Icon: Smile,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/text-improver',
        category: 'Writing Assistant'
    },
    {
        title: 'Paper Writer Pro',
        description: 'Write high-quality essays, reports, and papers on any subject.',
        Icon: Droplet,
        bg: { from: '#80bb12', to: '#cef574' },
        path: '/ai/paper-writer-pro',
        category: 'Writing Assistant'
    },
    {
        title: 'Script For Podcasting',
        description: 'Create a professional podcast episode script or segment outline with transitions.',
        Icon: Mic,
        bg: { from: '#ce3939', to: '#ee82a2' },
        path: '/ai/podcast-script',
        category: 'Writing Assistant'
    },
    {
        title: 'Viral Shorts/Reels Script',
        description: 'Write high-retention scripts for 30-60 second viral videos on any topic.',
        Icon: Video,
        bg: { from: '#f011a6', to: '#9682ee' },
        path: '/ai/viral-shorts-reels',
        category: 'Writing Assistant'
    },
    {
        title: 'Letter Writer Pro',
        description: 'Draft professional, heartfelt, or formal letters for any occasion or recipient.',
        Icon: Mail,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/letter-writer',
        category: 'Writing Assistant'
    },
    {
        title: 'Instagram Page Name & Bio',
        description: 'Generate creative account names and catchy bios with a clear value proposition.',
        Icon: Instagram,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/insta-bio',
        category: 'Social Media Tools'
    },
    {
        title: 'Social Media Calendar',
        description: 'Plan 4 weeks of engaging social media content with captions and visual ideas.',
        Icon: Calendar,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/social-calendar',
        category: 'Social Media Tools'
    },
    {
        title: 'Facebook Replies',
        description: 'Generate respectful and engaging responses to Facebook comments and messages.',
        Icon: Facebook,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/social-replies',
        category: 'Social Media Tools'
    },
    {
        title: 'Twitter/X Replies',
        description: 'Quickly draft smart, engaging, and relevant replies for your Twitter posts.',
        Icon: Twitter,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/social-replies',
        category: 'Social Media Tools'
    },
    {
        title: 'LinkedIn Replies',
        description: 'Maintain your professional presence with high-quality AI LinkedIn replies.',
        Icon: Linkedin,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/social-replies',
        category: 'Social Media Tools'
    },
    {
        title: 'Motivational Posts',
        description: 'Generate inspiring captions and quotes to boost engagement on your social profiles.',
        Icon: Target,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/motivational-post',
        category: 'Social Media Tools'
    },
    {
        title: 'TikTok Captions',
        description: 'Viral-optimized captions with hooks and niche hashtags for your TikTok content.',
        Icon: Music,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/tiktok-caption',
        category: 'Social Media Tools'
    },
    {
        title: 'Pinterest Pin Builder',
        description: 'Generate high-CTR Pinterest titles and descriptions for your pins.',
        Icon: LucideParkingMeter,
        bg: { from: '#3d3b3b', to: '#70b712' },
        path: '/ai/pinterest-pin',
        category: 'Social Media Tools'
    },
    {
        title: 'Print Design Prompts',
        description: 'Generate professional prompts for high-quality print designs and merchandise.',
        Icon: Image,
        bg: { from: '#e5d7f1', to: '#333838' },
        path: '/ai/print-design-prompts',
        category: 'Image Prompts'
    },
    {
        title: 'Coloring Book Prompts',
        description: 'Clear, black and white line art prompts for custom coloring book creations.',
        Icon: ImagePlus,
        bg: { from: '#ec161680', to: '#12B7AC' },
        path: '/ai/coloring-book-prompts',
        category: 'Image Prompts'
    },
    {
        title: 'Professional Headshots',
        description: 'High-end portrait prompts for LinkedIn or professional corporate profiles.',
        Icon: ImageIcon,
        bg: { from: '#289649', to: '#12B7AC' },
        path: '/ai/professional-headshots',
        category: 'Image Prompts'
    },
    {
        title: 'Book Cover Prompts',
        description: 'Conceptual prompts for stunning book covers across all major genres.',
        Icon: ImageIcon,
        bg: { from: '#af94ee', to: '#88cec7' },
        path: '/ai/book-cover-prompts',
        category: 'Image Prompts'
    },
    {
        title: 'Whiteboard Visuals',
        description: 'Simple, iconic visual prompts for explainer videos and presentations.',
        Icon: ImageIcon,
        bg: { from: '#F04A3C', to: '#12B7AC' },
        path: '/ai/whiteboard-visuals',
        category: 'Image Prompts'
    },
    {
        title: 'Realistic Portraits',
        description: 'Deeply detailed prompts for hyper-realistic human and animal portraits.',
        Icon: ImagePlay,
        bg: { from: '#7b87f1', to: '#e276ac' },
        path: '/ai/realistic-portraits',
        category: 'Image Prompts'
    },
    {
        title: 'Logo Design Ideas',
        description: 'Creative and minimal logo design prompts for modern brand identities.',
        Icon: BrainCog,
        bg: { from: '#78e79a', to: '#12B7AC' },
        path: '/ai/logo-design-ideas',
        category: 'Image Prompts'
    },
    {
        title: 'AI Art Explorer',
        description: 'Boundless creative prompts for surreal, abstract, and experimental AI art.',
        Icon: BrainCircuit,
        bg: { from: '#ec77cf', to: '#dcebea' },
        path: '/ai/ai-art-explorer',
        category: 'Image Prompts'
    },
    {
        title: 'Redbubble SEO Generator',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: ShoppingBag,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/redbubble-seo',
        category: 'E-commerce Tools'
    },
    {
        title: 'UGC Ad Script Generator',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: Video,
        bg: { from: '#e6d4d3', to: '#db9b47' },
        path: '/ai/ugc-script',
        category: 'E-commerce Tools'
    },
    {
        title: 'Content for Influencer Collaboration/ Influencer Outreach Email',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: Users,
        bg: { from: '#b081db', to: '#ee76a4' },
        path: '/ai/influencer-outreach',
        category: 'E-commerce Tools'
    },
    {
        title: 'Refund/ Return/ Exchange Response Email',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: RefreshCw,
        bg: { from: '#e6d4d3', to: '#160b46' },
        path: '/ai/refund-response',
        category: 'E-commerce Tools'
    },
    {
        title: 'Product Subscription Renewal Reminder',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: BellRing,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/renewal-reminder',
        category: 'E-commerce Tools'
    },
    {
        title: 'Ideas for Customer Loyalty Programs',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: Lightbulb,
        bg: { from: '#80bb12', to: '#cef574' },
        path: '/ai/loyalty-ideas',
        category: 'E-commerce Tools'
    },
    {
        title: 'Product Buying Guides',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: ShoppingCart,
        bg: { from: '#ce3939', to: '#ee82a2' },
        path: '/ai/buying-guide',
        category: 'E-commerce Tools'
    },
    {
        title: 'Product Description',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: FileText,
        bg: { from: '#f011a6', to: '#9682ee' },
        path: '/ai/product-description',
        category: 'E-commerce Tools'
    },
    {
        title: 'Instagram/Facebook Ad Copy',
        description: 'This tool helps generate a list of SEO-optimized keywords based on your blog post',
        Icon: Instagram,
        bg: { from: '#bde279', to: '#9682ee' },
        path: '/ai/ad-copy',
        category: 'E-commerce Tools'
    },
    {
        title: 'TikTok Viral Ads',
        description: 'Generate high-retention TikTok ad copy with viral hooks and trending hashtags.',
        Icon: Music,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/tiktok-viral-ads',
        category: 'Advertising Tools'
    },
    {
        title: 'LinkedIn Lead Ads',
        description: 'Draft professional B2B ad copy to drive high-quality leads on LinkedIn.',
        Icon: Linkedin,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/linkedin-lead-ads',
        category: 'Advertising Tools'
    },
    {
        title: 'Twitter/X Ad Copy',
        description: 'Short, punchy, and engaging ad copy optimized for the X feed algorithm.',
        Icon: Twitter,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/twitter-ad-copy',
        category: 'Advertising Tools'
    },
    {
        title: 'Google Ads Pro',
        description: 'Generate high-CTR headlines and descriptions for Google Search and Display ads.',
        Icon: Search,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/google-ads-pro',
        category: 'Advertising Tools'
    },
    {
        title: 'User Pain Points',
        description: 'Discover deep psychological pain points of your target audience for better marketing.',
        Icon: Target,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/user-pain-points',
        category: 'Advertising Tools'
    },
    {
        title: 'Ad Targeting Helper',
        description: 'Discover the perfect audience demographics and interests for your ad campaigns.',
        Icon: Target,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/ad-targeting-helper',
        category: 'Advertising Tools'
    },
    {
        title: 'Creative Ad Copy',
        description: 'Generate catchy and persuasive ad copy variations for any product.',
        Icon: LucideParkingMeter,
        bg: { from: '#3d3b3b', to: '#70b712' },
        path: '/ai/creative-ad-copy',
        category: 'Advertising Tools'
    },
    {
        title: 'Code Converter',
        description: 'Instantly convert code snippets from one programming language to another.',
        Icon: Code2,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/code-converter',
        category: 'Code Tools'
    },
    {
        title: 'Code Documentation',
        description: 'Generate professional comments and documentation for your functions and classes.',
        Icon: Laptop2,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/code-documentation',
        category: 'Code Tools'
    },
    {
        title: 'Code Generator',
        description: 'AI-powered boilerplates and logic generator for your programming projects.',
        Icon: SquareCode,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/code-generator',
        category: 'Code Tools'
    },
    {
        title: 'Code Refactor',
        description: 'Optimize your code for better performance, readability, and maintainability.',
        Icon: ActivitySquareIcon,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/code-refactor',
        category: 'Code Tools'
    },
    {
        title: 'Bug Detector',
        description: 'Scan your code to find potential logical errors and performance bottlenecks.',
        Icon: Bug,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/bug-detector',
        category: 'Code Tools'
    },
    {
        title: 'Code Explainer',
        description: 'Get a clear, human-language explanation of complex code snippets.',
        Icon: Lightbulb,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/code-explainer',
        category: 'Code Tools'
    },
    {
        title: 'Press Release Gen',
        description: 'Draft professional press releases to share your brand news and updates effectively.',
        Icon: FilePen,
        bg: { from: '#ec161680', to: '#12B7AC' },
        path: '/ai/press-release',
        category: 'Marketing Tools'
    },
    {
        title: 'Podcast Ad Script',
        description: 'Generate high-converting 15/30/60 second ad scripts for your audio sponsors.',
        Icon: Mic,
        bg: { from: '#289649', to: '#12B7AC' },
        path: '/ai/podcast-ad-script',
        category: 'Marketing Tools'
    },
    {
        title: 'Survey Invitation Emails',
        description: 'Draft enticing invitations to boost response rates for your customer surveys.',
        Icon: Mail,
        bg: { from: '#af94ee', to: '#88cec7' },
        path: '/ai/survey-emails',
        category: 'Marketing Tools'
    },
    {
        title: 'Customer Surveys',
        description: 'Generate insightful survey questions to gather valuable customer feedback.',
        Icon: ActivitySquareIcon,
        bg: { from: '#F04A3C', to: '#12B7AC' },
        path: '/ai/customer-surveys',
        category: 'Marketing Tools'
    },
    {
        title: 'Event Invitation Emails',
        description: 'Create professional invitations for webinars, product launches, or company events.',
        Icon: NotebookPenIcon,
        bg: { from: '#7b87f1', to: '#e276ac' },
        path: '/ai/event-invitation-emails',
        category: 'Marketing Tools'
    },
    {
        title: 'Quick 1-Click Blog post',
        description: 'Publish a complete, high-quality blog post with a single click and minimal input.',
        Icon: NotepadTextDashed,
        bg: { from: '#78e79a', to: '#12B7AC' },
        path: '/ai/quick-blog-post',
        category: 'Marketing Tools'
    },
    {
        title: 'GTM Strategy Planner',
        description: 'Draft a comprehensive Go-To-Market strategy to launch your product successfully.',
        Icon: Target,
        bg: { from: '#ec77cf', to: '#dcebea' },
        path: '/ai/gtm-strategy',
        category: 'Marketing Tools'
    },
    {
        title: 'Case Study Generator',
        description: 'Turn your customer success stories into compelling, high-converting case studies.',
        Icon: SquareMenu,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/case-study-generator',
        category: 'Marketing Tools'
    },
    {
        title: 'Children’s Book Titles',
        description: 'Find magical and memorable titles for your next children’s story or picture book.',
        Icon: PersonStandingIcon,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'Biography Titles',
        description: 'Generate powerful and personal titles for biographies and memoirs.',
        Icon: NotebookText,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'Historical Fiction Titles',
        description: 'Compelling titles that evoke a sense of time and place for historical novels.',
        Icon: House,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'Sci-Fi Book Titles',
        description: 'Futuristic and imaginative titles for your next science fiction masterpiece.',
        Icon: Rocket,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'Mystery & Thriller Titles',
        description: 'Enigmatic and gripping titles designed to keep your readers guessing.',
        Icon: Search,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/book-titles',
        category: 'Book Writing'
    },
    {
        title: 'Project Implementation Plan',
        description: 'Takes your PRD and creates a step-by-step plan to build your mobile or web app.',
        Icon: FileCode,
        bg: { from: '#4facfe', to: '#00f2fe' },
        path: '/ai/implementation-plan',
        category: 'Product Management'
    },
    {
        title: 'PRD Generator',
        description: 'Creates a Product Requirements Document (PRD) for your web or mobile app idea.',
        Icon: Workflow,
        bg: { from: '#667eea', to: '#764ba2' },
        path: '/ai/prd-generator',
        category: 'Product Management'
    },
    {
        title: 'Product Positioning',
        description: 'Assists in effectively giving ideas for positioning your product for success.',
        Icon: Target,
        bg: { from: '#f093fb', to: '#f5576c' },
        path: '/ai/product-positioning',
        category: 'Product Management'
    },
    {
        title: 'Product Demo Script',
        description: 'Craft compelling scripts that captivate your audience and showcase your value.',
        Icon: Tv2,
        bg: { from: '#fa709a', to: '#fee140' },
        path: '/ai/demo-script',
        category: 'Product Management'
    },
    {
        title: 'Product Roadmap Generator',
        description: 'Easily outline product goals, prioritize tasks, and track progress in one place.',
        Icon: Map,
        bg: { from: '#43e97b', to: '#38f9d7' },
        path: '/ai/product-roadmap',
        category: 'Product Management'
    },
    {
        title: 'Industry Trend Analysis',
        description: 'Simplifies the complex process of industry analysis, helping you identify key trends, assess impacts, and predict movements.',
        Icon: TrendingUp,
        bg: { from: '#3588F2', to: '#0BB0D7' },
        path: '/ai/trend-analysis',
        category: 'Business'
    },
    {
        title: 'Legal Memo Generator',
        description: 'Craft effective, professional legal memorandum for any purpose in seconds. Just input the purpose and see the magic!',
        Icon: Gavel,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/legal-memo',
        category: 'Business'
    },
    {
        title: 'Competitive Landscape',
        description: 'Your go-to tool for analyzing market trends, competitor strategies, and identifying growth opportunities in your industry.',
        Icon: BarChart3,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/competitive-landscape',
        category: 'Business'
    },
    {
        title: 'Persona Generator',
        description: 'Craft detailed and realistic user personas effortlessly to enhance your product development and marketing strategies.',
        Icon: Users,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/persona-generator',
        category: 'Business'
    },
    {
        title: 'Brand Strategy',
        description: 'Refine your brand identity and develop a powerful presence that stands out from the competition.',
        Icon: Flag,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/brand-strategy',
        category: 'Business'
    },
    {
        title: 'Business Model Generator',
        description: 'Plan and improve your business with a guided strategy tool that helps you create a solid plan for success.',
        Icon: LayoutGrid,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/business-model',
        category: 'Business'
    },
    {
        title: 'Business Idea Generator',
        description: 'Create 10 unique business ideas tailored to your specific interests, skills, and budget constraints.',
        Icon: Lightbulb,
        bg: { from: '#e67e22', to: '#f39c12' },
        path: '/ai/business-idea',
        category: 'Business'
    },
    {
        title: 'Slogan Generator',
        description: 'Create catchy and memorable slogans for your brand, product, or service that capture attention instantly.',
        Icon: Zap,
        bg: { from: '#8e44ad', to: '#9b59b6' },
        path: '/ai/slogan-generator',
        category: 'Business'
    },
    // Website Content
    {
        title: 'Landing Page Visualizer',
        description: 'Visualize your website content by providing image prompts in your chosen artistic style.',
        Icon: ImageIcon,
        bg: { from: '#f1c40f', to: '#f39c12' },
        path: '/ai/landing-page-image',
        category: 'Website Content'
    },
    {
        title: 'Full Service Page Content',
        description: 'Create informative and captivating service webpage content that perfectly markets your products.',
        Icon: FileText,
        bg: { from: '#2ecc71', to: '#27ae60' },
        path: '/ai/individual-service',
        category: 'Website Content'
    },
    {
        title: 'Service Descriptions',
        description: 'Generate concise and engaging service descriptions that accurately represent your business value.',
        Icon: PencilRuler,
        bg: { from: '#e74c3c', to: '#c0392b' },
        path: '/ai/service-descriptions',
        category: 'Website Content'
    },
    {
        title: 'About Us Page Builder',
        description: 'Write a comprehensive About Us page covering company journey, goals, and team introduction.',
        Icon: Users,
        bg: { from: '#3498db', to: '#2980b9' },
        path: '/ai/about-us',
        category: 'Website Content'
    },
    {
        title: 'SEO Service Page',
        description: 'Craft SEO-friendly service pages that resonate with your audience in any language.',
        Icon: Search,
        bg: { from: '#9b59b6', to: '#8e44ad' },
        path: '/ai/service-page-content',
        category: 'Website Content'
    },
    {
        title: 'Creative Home Page',
        description: 'Create high-converting landing pages with structured content and compelling copy.',
        Icon: Layout,
        bg: { from: '#1abc9c', to: '#16a085' },
        path: '/ai/creative-home-page',
        category: 'Website Content'
    },
    {
        title: 'Domain Name Ideas',
        description: 'Discover unique and engaging domain names for your website pool.',
        Icon: Globe,
        bg: { from: '#f39c12', to: '#d35400' },
        path: '/ai/domain-name-ideas',
        category: 'Website Content'
    },
    // Marketing Models
    {
        title: 'Storybrand Model',
        description: 'Position your brand as the guide and your customer as the hero of their own story.',
        Icon: BookOpen,
        bg: { from: '#e67e22', to: '#d35400' },
        path: '/ai/storybrand-model',
        category: 'Marketing Models'
    },
    {
        title: 'Story-Solve-Sell',
        description: 'Tell an engaging story, show how your product solves a problem, and motivate action.',
        Icon: Sparkles,
        bg: { from: '#27ae60', to: '#2ecc71' },
        path: '/ai/story-solve-sell',
        category: 'Marketing Models'
    },
    {
        title: 'Solution-Savings-Proof',
        description: 'Craft engaging content using the Solution-Savings-Social Proof model.',
        Icon: TicketCheckIcon,
        bg: { from: '#3498db', to: '#2980b9' },
        path: '/ai/solution-savings-social-proof',
        category: 'Marketing Models'
    },
    {
        title: 'P-A-R Framework',
        description: 'Use the Pain-Agitate-Relief framework to convert leads into loyal customers.',
        Icon: Target,
        bg: { from: '#e74c3c', to: '#c0392b' },
        path: '/ai/par-model',
        category: 'Marketing Models'
    },
    {
        title: 'Friend-Expert Model',
        description: 'Blend friendly interaction with professional wisdom for top-notch content creation.',
        Icon: Smile,
        bg: { from: '#f1c40f', to: '#f39c12' },
        path: '/ai/friend-expert',
        category: 'Marketing Models'
    },
    {
        title: 'Exclusive-Inclusive',
        description: 'Craft content making your product both elite and accessible to a broad base.',
        Icon: Zap,
        bg: { from: '#1abc9c', to: '#16a085' },
        path: '/ai/exclusive-inclusive',
        category: 'Marketing Models'
    },
    {
        title: 'Expectation-Surprise',
        description: 'Set up expectations and then delightfully surprise your audience to drive engagement.',
        Icon: Star,
        bg: { from: '#9b59b6', to: '#8e44ad' },
        path: '/ai/expectation-surprise',
        category: 'Marketing Models'
    },
    {
        title: 'Strong-Weak Model',
        description: 'Highlight strengths while honestly addressing limitations to inspire action.',
        Icon: ShieldCheck,
        bg: { from: '#34495e', to: '#2c3e50' },
        path: '/ai/strong-weak',
        category: 'Marketing Models'
    },
    {
        title: '6W\'s Marketing Model',
        description: 'Transform potential leads into customers by highlighting key features and benefits.',
        Icon: Workflow,
        bg: { from: '#16a085', to: '#1abc9c' },
        path: '/ai/six-ws-model',
        category: 'Marketing Models'
    },
    {
        title: 'Past-Present-Future',
        description: 'Use the Past-Present-Future model to guide users towards a better tomorrow.',
        Icon: FastForward,
        bg: { from: '#2980b9', to: '#3498db' },
        path: '/ai/past-present-future',
        category: 'Marketing Models'
    },
    {
        title: '5 Basic Objections',
        description: 'Address common customer objections and highlight your unique selling points.',
        Icon: MessageSquareDotIcon,
        bg: { from: '#d35400', to: '#e67e22' },
        path: '/ai/five-objections',
        category: 'Marketing Models'
    },
    {
        title: '3S’s Framework',
        description: 'Use the Star-Story-Solution framework to create captivating markdown content.',
        Icon: Star,
        bg: { from: '#e6d4d3', to: '#9682ee' },
        path: '/ai/three-ss-model',
        category: 'Marketing Models'
    },
    {
        title: '4P’s Narrative',
        description: 'Create impactful narratives using the Picture-Promise-Prove-Push framework.',
        Icon: PenTool,
        bg: { from: '#4E8CF2', to: '#6E49F1' },
        path: '/ai/four-ps-model',
        category: 'Marketing Models'
    },
    {
        title: 'PASTOR Copywriter',
        description: 'Address pain points, highlight benefits, and prompt audience action.',
        Icon: HeartHandshake,
        bg: { from: '#b081db', to: '#ee76a4' },
        path: '/ai/pastor-model',
        category: 'Marketing Models'
    },
    {
        title: 'P-A-S Model Builder',
        description: 'Use the Problem-Agitate-Solve model to present your product as the answer.',
        Icon: Zap,
        bg: { from: '#80bb12', to: '#cef574' },
        path: '/ai/pas-model',
        category: 'Marketing Models'
    },
    {
        title: 'B-A-B Feature Guide',
        description: 'Highlight your product\'s key features and benefits using the Before-After-Bridge model.',
        Icon: LayoutGrid,
        bg: { from: '#fa709a', to: '#fee140' },
        path: '/ai/bab-model',
        category: 'Marketing Models'
    },
    {
        title: 'A-I-D-A Copy Architect',
        description: 'Grab attention, generate interest, create desire, and provoke action.',
        Icon: Flag,
        bg: { from: '#667eea', to: '#764ba2' },
        path: '/ai/aida-model',
        category: 'Marketing Models'
    },
    // E-mail Tools
    {
        title: 'Follow-up Cold Email',
        description: 'Craft a strategic follow-up cold email with a gripping subject line, concise content, and a persuasive call to action.',
        Icon: Mail,
        bg: { from: '#3588F2', to: '#0BB0D7' },
        path: '/ai/follow-up-cold-email',
        category: 'E-mail Tools'
    },
    {
        title: 'Cold Email',
        description: 'Create an effective and engaging cold email, focusing on a captivating subject line, structured body and a compelling call to action.',
        Icon: Mail,
        bg: { from: '#B153EA', to: '#E549A3' },
        path: '/ai/cold-email',
        category: 'E-mail Tools'
    },
    {
        title: 'Newsletter E-Mail Pro',
        description: 'Craft compelling and personalized email newsletters effortlessly, driving engagement and conversions with your audience!',
        Icon: Mail,
        bg: { from: '#4E8CF2', to: '#6E49F1' },
        path: '/ai/newsletter-email-pro',
        category: 'E-mail Tools'
    },
    {
        title: 'Newsletter E-Mail',
        description: 'Your reliable tool for crafting engaging and easy-to-read newsletters, perfect for keeping your audience updated and engaged.',
        Icon: Mail,
        bg: { from: '#20C363', to: '#11B97E' },
        path: '/ai/newsletter-email',
        category: 'E-mail Tools'
    },
    {
        title: 'Lead Magnet Ideas',
        description: 'This tool crafts compelling lead magnet ideas that promise transformation, providing quick wins and valuable content for your ideal clients.',
        Icon: Lightbulb,
        bg: { from: '#F76C1C', to: '#F04A3C' },
        path: '/ai/lead-magnet-ideas',
        category: 'E-mail Tools'
    },
    {
        title: 'Abandoned Cart E-Mails',
        description: 'An AI tool that creates high-converting abandoned cart email sequences to recover lost sales and boost ROI effortlessly.',
        Icon: ShoppingCart,
        bg: { from: '#5C6AF1', to: '#427DF5' },
        path: '/ai/abandoned-cart-emails',
        category: 'E-mail Tools'
    },
    {
        title: 'Email Subject Lines',
        description: 'Craft eye-catching subject lines with this AI tool. Just input your email topic and see the magic!',
        Icon: Star,
        bg: { from: '#12B7AC', to: '#08B6CE' },
        path: '/ai/email-subject-lines',
        category: 'E-mail Tools'
    },
    {
        title: 'Email Sequence Generator',
        description: 'Build high-performing email series with a clear focus on your product\'s key features.',
        Icon: ActivitySquareIcon,
        bg: { from: '#4E8CF2', to: '#6E49F1' },
        path: '/ai/email-sequence-generator',
        category: 'E-mail Tools'
    },
    {
        title: 'Promotion E-Mail',
        description: 'Build engaging marketing emails for your product or service that drive sales and spark excitement.',
        Icon: Mail,
        bg: { from: '#F04A3C', to: '#12B7AC' },
        path: '/ai/promotion-email',
        category: 'E-mail Tools'
    },
    {
        title: 'Sales Email v2',
        description: 'Build high-performing sales emails that resonate with your target audience and drive massive numbers of conversions.',
        Icon: TrendingUp,
        bg: { from: '#2ecc71', to: '#27ae60' },
        path: '/ai/sales-email-v2',
        category: 'E-mail Tools'
    },
    // Website Content
    {
        title: 'Landing Page Visualizer',
        description: 'Instantly generate creative image prompts and content ideas for your website\'s hero, features, and background sections.',
        Icon: ImageIcon,
        bg: { from: '#fbc2eb', to: '#a6c1ee' },
        path: '/ai/landing-page-visualizer',
        category: 'Website Content'
    },
    {
        title: 'Full Service Page Content',
        description: 'Instantly create high-converting content for any service or product page, complete with features, benefits, and CTAs.',
        Icon: Layout,
        bg: { from: '#E3FDF5', to: '#FFE6FA' },
        path: '/ai/full-service-page',
        category: 'Website Content'
    },
    {
        title: 'Service Descriptions',
        description: 'Your go-to AI tool for generating concise and engaging service descriptions, accurately representing your business\'s value.',
        Icon: FileText,
        bg: { from: '#74EBD5', to: '#9FACE6' },
        path: '/ai/service-descriptions',
        category: 'Website Content'
    },
    {
        title: 'About Us Page Builder',
        description: 'Craft a powerful company narrative that builds trust, showcases your mission, and connects personally with your audience.',
        Icon: Users,
        bg: { from: '#667eea', to: '#764ba2' },
        path: '/ai/about-us-builder',
        category: 'Website Content'
    },
    {
        title: 'SEO Service Page',
        description: 'Write SEO-friendly service page content that ranks high and converts visitors into loyal customers in any niche.',
        Icon: Search,
        bg: { from: '#fddb92', to: '#d1fdff' },
        path: '/ai/seo-service-page',
        category: 'Website Content'
    },
    {
        title: 'Creative Home Page',
        description: 'Build a complete home page blueprint including headlines, sub-headlines, structure, and calls to action that convert.',
        Icon: Layout,
        bg: { from: '#D4FC79', to: '#96E6A1' },
        path: '/ai/creative-home-page',
        category: 'Website Content'
    },
    // 2D Animation
    {
        title: '2D Video Script Generator',
        description: 'Turns children\'s stories into fun and engaging 2D animation scripts with simple narration and dialogue.',
        Icon: Video,
        bg: { from: '#FF9A8B', to: '#FF6A88' },
        path: '/ai/2d-video-script',
        category: '2D Animation'
    },
    {
        title: '2D Video Prompt Generator',
        description: 'Converts story-based image prompts into detailed, actionable video prompts tailored for 2D animation videos.',
        Icon: VideoIcon,
        bg: { from: '#4FACFE', to: '#00F2FE' },
        path: '/ai/2d-video-prompt',
        category: '2D Animation'
    },
    {
        title: '2D Animation - Image Prompts Generator',
        description: 'Turns your stories and character details into image prompts, helping you create clear and vivid illustrations.',
        Icon: ImageIcon,
        bg: { from: '#667EEA', to: '#764BA2' },
        path: '/ai/2d-image-prompts',
        category: '2D Animation'
    },
    {
        title: '2D Animation - Characters Generator',
        description: 'Identifies main characters from the provided story and generates clear, vivid descriptions for 2D animation.',
        Icon: Users,
        bg: { from: '#F6D365', to: '#FDA085' },
        path: '/ai/2d-characters-generator',
        category: '2D Animation'
    },
    {
        title: '2D Animation - Story Generator',
        description: 'Turns a one-line idea into a fun and interesting story, perfect for children\'s 2D animation projects.',
        Icon: BookOpen,
        bg: { from: '#2AF598', to: '#009EFD' },
        path: '/ai/2d-story-generator',
        category: '2D Animation'
    },
    {
        title: '2D Animation - Kids Story Ideas',
        description: 'Helps you come up with 10 fun and creative story ideas for 2D children\'s animations based on your chosen theme.',
        Icon: Lightbulb,
        bg: { from: '#A18CD1', to: '#FBC2EB' },
        path: '/ai/2d-kids-story-ideas',
        category: '2D Animation'
    },
    {
        title: '3D Character Generator',
        description: 'Creates character details for each character in your story, including their look, outfit, and personality traits.',
        Icon: Users,
        bg: { from: '#3B82F6', to: '#2563EB' },
        path: '/ai/3d-character-generator',
        category: '3D Animation'
    },
    {
        title: '3D Story Generator',
        description: 'Expands a one-liner into a full story with vibrant scenes, lovable characters, and dynamic action perfect for 3D animation.',
        Icon: BookOpen,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/3d-story-generator',
        category: '3D Animation'
    },
    {
        title: '3D Kids Story Ideas Generator',
        description: 'Generates creative story ideas instantly for kids\' animated videos or books! Just provide a theme, and it does the rest.',
        Icon: Lightbulb,
        bg: { from: '#F59E0B', to: '#D97706' },
        path: '/ai/3d-kids-story-ideas',
        category: '3D Animation'
    },
    {
        title: 'Scene Script Writer',
        description: 'This tool helps you write clear and detailed screenplay for a specific movie scene, making sure everything fits the story.',
        Icon: PenTool,
        bg: { from: '#10B981', to: '#0D9488' },
        path: '/ai/scene-script-writer',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Scene List Crafter',
        description: 'This tool helps writers break their screenplay into 30-40 clear scenes, ensuring smooth story flow and structure.',
        Icon: Layout,
        bg: { from: '#6366F1', to: '#4F46E5' },
        path: '/ai/scene-list-crafter',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Beat Sheet Generator',
        description: 'This tool organizes movie plots into clear story beats, helping you build a smooth narrative with engaging twists.',
        Icon: Sparkles,
        bg: { from: '#14B8A6', to: '#0F766E' },
        path: '/ai/beat-sheet-generator',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Character Development',
        description: 'This tool helps writers create detailed characters that fit perfectly into the story, making the plot stronger and more engaging.',
        Icon: PersonStandingIcon,
        bg: { from: '#F43F5E', to: '#E11D48' },
        path: '/ai/character-development',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Act Breakdown',
        description: 'This tool helps writers turn movie ideas into clear, structured acts using Dan Harmon\'s Story Circle for smooth storytelling.',
        Icon: Workflow,
        bg: { from: '#8B5CF6', to: '#7C3AED' },
        path: '/ai/act-breakdown',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Movie Synopsis Generator',
        description: 'This tool helps you turn your movie idea, theme, and characters into a short, engaging synopsis that tells the story excitingly.',
        Icon: Rocket,
        bg: { from: '#D946EF', to: '#C026D3' },
        path: '/ai/movie-synopsis-generator',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Character Summary Builder',
        description: 'This tool creates quick and easy character summaries based on your movie idea, helping you define the main hero and villain.',
        Icon: Users,
        bg: { from: '#F97316', to: '#D97706' },
        path: '/ai/character-summary-builder',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Movie Theme Creator',
        description: 'This tool helps you create a clear and engaging theme for your movie by breaking down its key story elements.',
        Icon: Target,
        bg: { from: '#84CC16', to: '#65A30D' },
        path: '/ai/movie-theme-creator',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Logline Creator',
        description: 'This tool helps you create short, catchy one-sentence summaries for your movie that grab attention and interest.',
        Icon: PenTool,
        bg: { from: '#6366F1', to: '#3B82F6' },
        path: '/ai/logline-creator',
        category: 'Movie Script Writing Tool'
    },
    {
        title: 'Amazon Niche Finder',
        description: 'Identify the best Amazon categories for affiliate marketing based on your expertise and interests.',
        Icon: Target,
        bg: { from: '#F97316', to: '#D97706' },
        path: '/ai/amazon-niche-finder',
        category: 'Idea Generation'
    },
    {
        title: 'Prompt Generator',
        description: 'Turn your basic ideas into professional, high-quality instructions for any AI model.',
        Icon: BrainCircuit,
        bg: { from: '#6366F1', to: '#4F46E5' },
        path: '/ai/prompt-generator',
        category: 'Idea Generation'
    },
    {
        title: 'Brainstorm Ideas',
        description: 'Generate creative and actionable ideas for any problem or project in seconds.',
        Icon: Lightbulb,
        bg: { from: '#F59E0B', to: '#D97706' },
        path: '/ai/brainstorm-ideas',
        category: 'Idea Generation'
    },
    {
        title: 'Business Name Generator',
        description: 'Get innovative and catchy brand name ideas by providing details about your company.',
        Icon: Target,
        bg: { from: '#F43F5E', to: '#E11D48' },
        path: '/ai/business-name-generator',
        category: 'Idea Generation'
    },
    {
        title: 'Niche Idea Generator',
        description: 'Unique, engaging, and specially tailored niche concepts for your next project or content.',
        Icon: Search,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/niche-idea-generator',
        category: 'Idea Generation'
    },
    {
        title: 'Review Generator',
        description: 'Share your thoughts easily with comprehensive and articulate reviews for any product.',
        Icon: Star,
        bg: { from: '#FACC15', to: '#EAB308' },
        path: '/ai/review-generator',
        category: 'Personal Tools'
    },
    {
        title: 'Resume Builder (JD Match)',
        description: 'Create a personalized resume tailored to a specific job description for maximum impact.',
        Icon: Briefcase,
        bg: { from: '#3B82F6', to: '#1D4ED8' },
        path: '/ai/resume-builder-jd',
        category: 'Personal Tools'
    },
    {
        title: 'Job Interview Prep Helper',
        description: 'Prepare for upcoming interviews with tailored questions and persuasive answers.',
        Icon: Target,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/job-interview-prep',
        category: 'Personal Tools'
    },
    {
        title: 'Resume Writer',
        description: 'Craft or polish your professional resume to stand out in the job market.',
        Icon: FileText,
        bg: { from: '#6366F1', to: '#4F46E5' },
        path: '/ai/resume-writer',
        category: 'Personal Tools'
    },
    {
        title: 'CV Cover Letter Crafting',
        description: 'Write a tailored cover letter focusing on your qualifications and company objectives.',
        Icon: Briefcase,
        bg: { from: '#8B5CF6', to: '#7C3AED' },
        path: '/ai/cv-cover-letter-crafting',
        category: 'Extras'
    },
    {
        title: 'Thank You Note Creator',
        description: 'Express your gratitude with heartfelt and professional thank you notes with ease.',
        Icon: HeartHandshake,
        bg: { from: '#F43F5E', to: '#E11D48' },
        path: '/ai/thank-you-note-creator',
        category: 'Personal Tools'
    },
    {
        title: 'Travel Itinerary Planner',
        description: 'Make your vacations more enjoyable! This tool assists in crafting your ideal travel itinerary.',
        Icon: Globe,
        bg: { from: '#0EA5E9', to: '#2563EB' },
        path: '/ai/travel-itinerary-planner',
        category: 'Personal Tools'
    },
    {
        title: 'Work out Plan Guide Generator',
        description: 'Personalized workout plans based on your fitness goals, equipment, and schedule.',
        Icon: Dumbbell,
        bg: { from: '#84CC16', to: '#10B981' },
        path: '/ai/workout-plan-guide',
        category: 'Personal Tools'
    },
    {
        title: 'Social Media Bio Generator',
        description: 'Create the perfect first impression with professional or creative bios for any platform.',
        Icon: Instagram,
        bg: { from: '#E11D48', to: '#DB2777' },
        path: '/ai/social-media-bio-generator',
        category: 'Personal Tools'
    },
    {
        title: 'Recipe Suggestions Generator',
        description: 'Find the perfect healthy recipes for your next meal based on what you have.',
        Icon: ChefHat,
        bg: { from: '#FB923C', to: '#EA580C' },
        path: '/ai/recipe-suggestions',
        category: 'Personal Tools'
    },
    {
        title: 'Budget Planner',
        description: 'Your personal architect for budgeting and saving towards financial goals.',
        Icon: Wallet,
        bg: { from: '#10B981', to: '#0D9488' },
        path: '/ai/budget-planner',
        category: 'Personal Tools'
    },
    {
        title: 'Balanced Diet Chart Generator',
        description: 'Custom meal charts designed to meet your health and nutrition objectives.',
        Icon: Salad,
        bg: { from: '#F43F5E', to: '#FB923C' },
        path: '/ai/balanced-diet-chart',
        category: 'Personal Tools'
    },
    {
        title: 'Language Translator',
        description: 'Quickly translate text from any language to another, for effortless global communication.',
        Icon: Languages,
        bg: { from: '#6366F1', to: '#4F46E5' },
        path: '/ai/language-translator',
        category: 'Personal Tools'
    },
    {
        title: 'Grammar Checker',
        description: 'Instantly check and correct grammar, spelling, and style mistakes in your text.',
        Icon: CheckCircle,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/grammar-checker',
        category: 'Personal Tools'
    },
    {
        title: 'Excel Formula Generator',
        description: 'Stop struggling with complex formulas. Describe the calculation, and we generate it.',
        Icon: Calculator,
        bg: { from: '#22C55E', to: '#16A34A' },
        path: '/ai/excel-formula-generator',
        category: 'Personal Tools'
    },
    {
        title: 'Creative Writing',
        description: 'Write artful content, such as poems or essays, based on your inspiration.',
        Icon: PenTool,
        bg: { from: '#8B5CF6', to: '#C026D3' },
        path: '/ai/creative-writing',
        category: 'Personal Tools'
    },
    {
        title: 'Book Summarizer',
        description: 'Instantly summarize any book. Get key insights, themes, and plot summaries.',
        Icon: BookOpen,
        bg: { from: '#F97316', to: '#E11D48' },
        path: '/ai/book-summarizer',
        category: 'Extras'       
    },
    {
        title: 'YT Description (Short)',
        description: 'SEO-optimized descriptions for your YouTube Shorts and short viral videos.',
        Icon: Youtube,
        bg: { from: '#EF4444', to: '#DC2626' },
        path: '/ai/yt-description-short',
        category: 'Extras'
    },
    {
        title: 'YT Description (Tutorials)',
        description: 'Specialized SEO descriptions for your long-form tutorial videos on YouTube.',
        Icon: Youtube,
        bg: { from: '#B91C1C', to: '#991B1B' },
        path: '/ai/yt-description-tutorial',
        category: 'Extras'
    },
    {
        title: 'Emoji Puzzle',
        description: 'This tool generates fun and challenging emoji-based quizzes, perfect for engaging audiences.',
        Icon: Puzzle,
        bg: { from: '#fbc2eb', to: '#a6c1ee' },
        path: '/ai/emoji-puzzle',
        category: 'Quiz'
    },
    {
        title: '2-Option Quiz',
        description: 'This tool helps you quickly generate a structured 2-option quiz on any topic.',
        Icon: ListChecks,
        bg: { from: '#D4FC79', to: '#96E6A1' },
        path: '/ai/two-option-quiz',
        category: 'Quiz'
    },
    {
        title: 'Would You Rather Quiz',
        description: 'Generates tailored "Would You Rather" questions based on specified topics and difficulty levels.',
        Icon: MessageSquare,
        bg: { from: '#84CC16', to: '#10B981' },
        path: '/ai/would-you-rather-quiz',
        category: 'Quiz'
    },
    {
        title: 'Multiple Choice Questions (MCQs) Quiz',
        description: 'Create tailored multiple-choice quizzes by generating questions based on your selected topic.',
        Icon: ClipboardList,
        bg: { from: '#fbc2eb', to: '#a6c1ee' },
        path: '/ai/mcq-quiz',
        category: 'Quiz'
    },
    {
        title: 'Quiz Generator',
        description: 'Generate comprehensive quizzes on any topic with varied question types and difficulty levels.',
        Icon: LayoutTemplate,
        bg: { from: '#3588F2', to: '#0BB0D7' },
        path: '/ai/quiz-generator',
        category: 'Quiz'
    },
    {
        title: 'Module Content Creator',
        description: 'Craft detailed, engaging course content for any module, including structured lessons and explanations.',
        Icon: GraduationCap,
        bg: { from: '#FF9A8B', to: '#FF6A88' },
        path: '/ai/module-content-creator',
        category: 'Education Tools'
    },
    {
        title: 'Course Overview Helper',
        description: 'Generates essential course details, including titles, descriptions, and structural outcomes.',
        Icon: BookOpenCheck,
        bg: { from: '#4FACFE', to: '#00F2FE' },
        path: '/ai/course-overview',
        category: 'Education Tools'
    },
    {
        title: 'Curriculum Design Pro',
        description: 'Design tailored curricula based on academic levels and specific educational goals.',
        Icon: FileSearch,
        bg: { from: '#667EEA', to: '#764BA2' },
        path: '/ai/curriculum-design',
        category: 'Education Tools'
    },
    {
        title: 'Lesson Plan Generator',
        description: 'Create comprehensive and structured lesson plans tailored to specific topics and student levels.',
        Icon: ListChecks,
        bg: { from: '#F6D365', to: '#FDA085' },
        path: '/ai/lesson-plan-generator',
        category: 'Education Tools'
    },
    {
        title: 'Lesson Content Architect',
        description: 'Provides in-depth, structured, and engaging content for specific lessons within a larger curriculum.',
        Icon: FileText,
        bg: { from: '#2AF598', to: '#009EFD' },
        path: '/ai/lesson-content',
        category: 'Education Tools'
    },
    {
        title: 'Lesson Worksheet Pro',
        description: 'Build high-quality educational worksheets designed to assess student understanding of any lesson.',
        Icon: ClipboardList,
        bg: { from: '#A18CD1', to: '#FBC2EB' },
        path: '/ai/lesson-worksheet',
        category: 'Education Tools'
    },
    {
        title: 'Reading Passage Architect',
        description: 'Generates engaging reading passages across various genres to support literacy and comprehension.',
        Icon: BookOpen,
        bg: { from: '#FF9A8B', to: '#FF6A88' },
        path: '/ai/reading-passage-generator',
        category: 'Education Tools'
    },
    {
        title: 'Scientific Report Architect',
        description: 'Create scientific reports with ease, ensuring accuracy and professionalism in research presentation.',
        Icon: Atom,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/scientific-report',
        category: 'Academic & Research'
    },
    {
        title: 'Project Proposal Generator',
        description: 'Turn your project ideas into professional and persuasive proposals that capture attention.',
        Icon: FilePlus,
        bg: { from: '#3B82F6', to: '#1D4ED8' },
        path: '/ai/project-proposal',
        category: 'Academic & Research'
    },
    {
        title: 'Report Writing Assistant',
        description: 'Write professional reports, drafting clear and detailed content that ensures effective communication.',
        Icon: FileText,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/report-writing-assistant',
        category: 'Academic & Research'
    },
    {
        title: 'Homework Help AI',
        description: 'Provides simple explanations and assistance to help students understand and complete assignments.',
        Icon: HelpingHand,
        bg: { from: '#F59E0B', to: '#D97706' },
        path: '/ai/homework-help',
        category: 'Academic & Research'
    },
    {
        title: 'Math Solver & Explainer',
        description: 'Provides step-by-step solutions and clear explanations for math problems, basic to advanced.',
        Icon: Calculator,
        bg: { from: '#8B5CF6', to: '#7C3AED' },
        path: '/ai/math-solver',
        category: 'Academic & Research'
    },
    {
        title: 'Study Assistant & Note Taker',
        description: 'Build organized notes and summaries to boost overall academic performance and retention.',
        Icon: StickyNote,
        bg: { from: '#D946EF', to: '#C026D3' },
        path: '/ai/study-assistant',
        category: 'Academic & Research'
    },
    {
        title: 'Research Assistant',
        description: 'Draft professional research documents, ensuring complex work is communicated clearly.',
        Icon: Microscope,
        bg: { from: '#0EA5E9', to: '#2563EB' },
        path: '/ai/research-assistant',
        category: 'Academic & Research'
    },
    {
        title: 'Grammar & Style Rewriter',
        description: 'Correct grammar and improve style to make your text more professional and engaging.',
        Icon: Feather,
        bg: { from: '#84CC16', to: '#65A30D' },
        path: '/ai/grammar-style-rewriter',
        category: 'Academic & Research'
    },
    {
        title: 'Content Summarizer & Simplifier',
        description: 'Summarize long and complex content into clear, simple highlights for anyone to understand.',
        Icon: Minimize2,
        bg: { from: '#fbbf24', to: '#f59e0b' },
        path: '/ai/content-summarizer',
        category: 'Academic & Research'
    },
    {
        title: 'Performance Appraisal Letter',
        description: 'Notify specific employees to praise their work performance during a calendar year.',
        Icon: FileCheck,
        bg: { from: '#4C51BF', to: '#667EEA' },
        path: '/ai/performance-appraisal-letter',
        category: 'HR Tools'
    },
    {
        title: 'Relieving Letter Generator',
        description: 'Formal way of communicating to the employee that the resignation has been accepted.',
        Icon: LogOut,
        bg: { from: '#4A5568', to: '#718096' },
        path: '/ai/relieving-letter',
        category: 'HR Tools'
    },
    {
        title: 'Employee Ice-Breaker Questions',
        description: 'Facilitating smoother introductions and engagement in a workplace setting.',
        Icon: MessageSquare,
        bg: { from: '#00B5D8', to: '#3182CE' },
        path: '/ai/employee-ice-breaker',
        category: 'HR Tools'
    },
    {
        title: 'Employee Recognition Letter',
        description: 'Create professional recognition letters to celebrate outstanding achievements.',
        Icon: Award,
        bg: { from: '#D69E2E', to: '#ED8936' },
        path: '/ai/employee-recognition-letter',
        category: 'HR Tools'
    },
    {
        title: 'Employee Growth Plan',
        description: 'Develop your employees skills with tailored growth plans.',
        Icon: TrendingUp,
        bg: { from: '#38A169', to: '#319795' },
        path: '/ai/employee-growth-plan',
        category: 'HR Tools'
    },
    {
        title: 'Employee Performance Review',
        description: 'Generate insightful and constructive feedback about that employee.',
        Icon: UserCheck,
        bg: { from: '#805AD5', to: '#9F7AEA' },
        path: '/ai/employee-performance-review',
        category: 'HR Tools'
    },
    {
        title: 'Candidate Reach Out Email',
        description: 'Generate emails to connect with potential job candidates professionally.',
        Icon: UserPlus,
        bg: { from: '#E53E3E', to: '#ED64A6' },
        path: '/ai/candidate-reach-out-email',
        category: 'HR Tools'
    },
    {
        title: 'Fun Friday Ideas',
        description: 'An AI tool that helps you come up with exciting and enjoyable ideas for Fun Friday.',
        Icon: PartyPopper,
        bg: { from: '#ED64A6', to: '#805AD5' },
        path: '/ai/fun-friday-ideas',
        category: 'HR Tools'
    },
    {
        title: 'Interview Feedback & Assessment',
        description: 'Analyze interview transcripts and make hiring decisions easier with scores.',
        Icon: UserCheck,
        bg: { from: '#3182CE', to: '#4C51BF' },
        path: '/ai/interview-feedback',
        category: 'HR Tools'
    },
    {
        title: 'Interview Assessment Tool',
        description: 'Build targeted interview assessment questionnaires for detailed evaluation.',
        Icon: ClipboardList,
        bg: { from: '#319795', to: '#00B5D8' },
        path: '/ai/interview-assessment',
        category: 'HR Tools'
    },
    {
        title: 'Exit Interview Generator',
        description: 'Gain insights that can help retain employees with simple survey questions.',
        Icon: LogOut,
        bg: { from: '#718096', to: '#4A5568' },
        path: '/ai/exit-interview',
        category: 'HR Tools'
    },
    {
        title: 'Employee Referral Email',
        description: 'Craft effective, professional referral emails in no time.',
        Icon: UserPlus,
        bg: { from: '#38A169', to: '#48BB78' },
        path: '/ai/employee-referral-email',
        category: 'HR Tools'
    },
    {
        title: 'Employee Survey Generator',
        description: 'A tool that simplifies the process of generating employee survey questionnaires.',
        Icon: ClipboardList,
        bg: { from: '#ECC94B', to: '#D69E2E' },
        path: '/ai/employee-survey',
        category: 'HR Tools'
    },
    {
        title: 'Job Rejection Email',
        description: 'Generate kind yet firm job rejection emails for unsuccessful candidates.',
        Icon: XCircle,
        bg: { from: '#F56565', to: '#718096' },
        path: '/ai/job-rejection-email',
        category: 'HR Tools'
    },
    {
        title: 'On-boarding Process Email',
        description: 'Ensuring a smooth on-boarding journey through efficient email communication.',
        Icon: UserPlus,
        bg: { from: '#00B5D8', to: '#4C51BF' },
        path: '/ai/on-boarding-email',
        category: 'HR Tools'
    },
    {
        title: 'Employee Confirmation Email',
        description: 'Confirm that an employee has been hired officially with a start date.',
        Icon: FileCheck,
        bg: { from: '#48BB78', to: '#38A169' },
        path: '/ai/employee-confirmation-email',
        category: 'HR Tools'
    },
    {
        title: 'Interview Scheduling Email',
        description: 'Organize interviews smoothly with professional scheduling emails.',
        Icon: Calendar,
        bg: { from: '#4299E1', to: '#4C51BF' },
        path: '/ai/interview-scheduling-email',
        category: 'HR Tools'
    },
    {
        title: 'Job Description Generator',
        description: 'Craft comprehensive job descriptions for LinkedIn and job boards.',
        Icon: Briefcase,
        bg: { from: '#4C51BF', to: '#805AD5' },
        path: '/ai/job-description-generator',
        category: 'HR Tools'
    },
    {
        title: 'AI Caller Prompt Generator',
        description: 'Create customized AI voice assistants that handle customer calls efficiently.',
        Icon: Mic,
        bg: { from: '#4F46E5', to: '#7C3AED' },
        path: '/ai/ai-caller-prompt',
        category: 'Support Tools'
    },
    {
        title: 'User Manual Writing',
        description: 'Easily create a user-friendly manual that clearly explains how to use your product.',
        Icon: Book,
        bg: { from: '#10B981', to: '#0D9488' },
        path: '/ai/user-manual-writing',
        category: 'Support Tools'
    },
    {
        title: 'Support Docs',
        description: 'Create detailed and user-friendly support documentation, tailored to your product.',
        Icon: LifeBuoy,
        bg: { from: '#06B6D4', to: '#0284C7' },
        path: '/ai/support-docs',
        category: 'Support Tools'
    },
    {
        title: 'Quality Audit Form',
        description: 'Simplifies evaluated business areas, ensuring teams meet high standards.',
        Icon: ClipboardCheck,
        bg: { from: '#F59E0B', to: '#EA580C' },
        path: '/ai/quality-audit-form',
        category: 'Support Tools'
    },
    {
        title: 'FAQ Generator',
        description: 'Create tailored FAQs, ensuring questions and answers are directly relevant.',
        Icon: HelpCircle,
        bg: { from: '#3B82F6', to: '#4F46E5' },
        path: '/ai/faq-generator',
        category: 'Support Tools'
    },
    {
        title: 'Customer Review Response',
        description: 'Simplifies crafting tailored responses to customer reviews, enhancing reputation.',
        Icon: MessageSquare,
        bg: { from: '#F43F5E', to: '#DB2777' },
        path: '/ai/customer-review-response',
        category: 'Support Tools'
    },
    {
        title: 'Customer Objections',
        description: 'Create personalized and empathetic responses to customer objections.',
        Icon: ShieldCheck,
        bg: { from: '#EF4444', to: '#475569' },
        path: '/ai/customer-objections',
        category: 'Support Tools'
    },
    {
        title: 'Canned Responses',
        description: 'Streamlines communication by quickly generating professional snippets.',
        Icon: Zap,
        bg: { from: '#64748B', to: '#1E293B' },
        path: '/ai/canned-responses',
        category: 'Support Tools'
    },
    {
        title: 'Customer Support Call',
        description: 'Assisting customers regarding their problems. script for effectively assistance.',
        Icon: PhoneIncoming,
        bg: { from: '#4F46E5', to: '#2563EB' },
        path: '/ai/customer-support-call',
        category: 'Support Tools'
    },
    {
        title: 'Call Scripts Generator',
        description: 'Craft effective, professional call script for your customers.',
        Icon: Mic,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/call-scripts-generator',
        category: 'Support Tools'
    },
    {
        title: 'Transactional Emails',
        description: 'Crafting tailored transactional emails for various purposes.',
        Icon: Mail,
        bg: { from: '#06B6D4', to: '#0891B2' },
        path: '/ai/transactional-emails',
        category: 'Support Tools'
    },
    {
        title: 'Prospect Research',
        description: 'Step-by-step approach to effectively identify and engage potential customers.',
        Icon: Search,
        bg: { from: '#F59E0B', to: '#D97706' },
        path: '/ai/prospect-research',
        category: 'Sales Tools'
    },
    {
        title: 'OKR Generator',
        description: 'quickly set clear goals and track progress, achievement business objectives.',
        Icon: Target,
        bg: { from: '#8B5CF6', to: '#7C3AED' },
        path: '/ai/okr-generator',
        category: 'Business'
    },
    {
        title: 'Elevator Pitch',
        description: 'Elevator Pitch articulates the core aspects of your business or product.',
        Icon: Zap,
        bg: { from: '#F43F5E', to: '#E11D48' },
        path: '/ai/elevator-pitch',
        category: 'Sales Tools'
    },
    {
        title: 'Develop Sales Process',
        description: ' strategic guidance for creating an effective sales process, tailored needs.',
        Icon: TablePropertiesIcon,
        bg: { from: '#475569', to: '#1E293B' },
        path: '/ai/develop-sales-process',
        category: 'Sales Tools'
    },
    {
        title: 'Animation Breakdown',
        description: 'This tool turns your animation script into a detailed breakdown of scenes and shots, guiding animators with camera-ready prompts, dialogues, and visual instructions for each frame.',
        Icon: Camera,
        bg: { from: '#4F46E5', to: '#3B82F6' },
        path: '/ai/animation-breakdown',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Character & Background Generator',
        description: 'This tool transforms your animation script into detailed image prompts by identifying characters and settings, helping you generate AI visuals for every scene with consistency and clarity.',
        Icon: Sparkles,
        bg: { from: '#10B981', to: '#059669' },
        path: '/ai/character-generator',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Animation Story Generator',
        description: 'This tool transforms your basic story idea into a fully structured, professional-quality animation script, ready for production — all based on your style, duration, and characters.',
        Icon: Video,
        bg: { from: '#06B6D4', to: '#0891B2' },
        path: '/ai/animation-story',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Animation Story Ideas',
        description: 'This tool helps you come up with 5 creative and fun animation story ideas based on your chosen theme—perfect for making videos that kids and teens will love.',
        Icon: Lightbulb,
        bg: { from: '#F59E0B', to: '#D97706' },
        path: '/ai/animation-ideas',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Music Video Prompt Generator',
        description: 'It helps you create engaging video prompts based on your lyrics, including Pixar-style video scene prompts, to create magical and imaginative visuals for each line of the song.',
        Icon: Music,
        bg: { from: '#F43F5E', to: '#E11D48' },
        path: '/ai/music-video-prompts',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Historical Facts Script',
        description: 'This tool helps you easily create fun and fascinating Instagram Reels about history, perfect for grabbing attention and sharing cool facts in a snap!',
        Icon: Share2,
        bg: { from: '#FB923C', to: '#EA580C' },
        path: '/ai/historical-facts',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Movie Trailer Script',
        description: 'This is your go-to tool for creating engaging movie trailer scripts. It\'s as simple as providing your film\'s genre and trailer duration.',
        Icon: Clapperboard,
        bg: { from: '#64748B', to: '#334155' },
        path: '/ai/movie-trailer',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Film Image Prompts',
        description: 'Turn your scripts into vivid image prompts for seamless film production. Your go-to tool for translating words into visual masterpieces.',
        Icon: ImageIcon,
        bg: { from: '#8B5CF6', to: '#7C3AED' },
        path: '/ai/film-image-prompts',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Film Script Writer',
        description: 'Get your film scripts, filled with expressive scenes and concise dialogues. Just input your film\'s specifics and watch the magic unfold.',
        Icon: FileText,
        bg: { from: '#EF4444', to: '#475569' },
        path: '/ai/film-script-writer',
        category: 'AI Film-Making Tools'
    },
    {
        title: 'Song Lyrics Designer',
        description: 'This AI tool guides you in creating song lyrics with a clear narrative and structure, resonating deeply with your audience.',
        Icon: Music,
        bg: { from: '#2DD4BF', to: '#059669' },
        path: '/ai/song-lyrics-designer',
        category: 'AI Film-Making Tools'
    }
]

export const dummyTestimonialData = [
    {
        image: assets.profile_img_1,
        name: 'John Doe',
        title: 'Marketing Director, TechCorp',
        content: 'ContentAI has revolutionized our content workflow. The quality of the articles is outstanding, and it saves us hours of work every week.',
        rating: 4,
    },
    {
        image: assets.profile_img_1,
        name: 'Jane Smith',
        title: 'Content Creator, TechCorp',
        content: 'ContentAI has made our content creation process effortless. The AI tools have helped us produce high-quality content faster than ever before.',
        rating: 5,
    },
    {
        image: assets.profile_img_1,
        name: 'David Lee',
        title: 'Content Writer, TechCorp',
        content: 'ContentAI has transformed our content creation process. The AI tools have helped us produce high-quality content faster than ever before.',
        rating: 4,
    }
    
]


export const dummyCreationData = [
    {
        "id": 9,
        "user_id": "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
        "prompt": "Generate a blog title for the keyword blog in the category Technology.",
        "content": "Here are a few blog title options for a technology blog, playing with different angles:\n\n**General & Broad:**\n\n*   The Tech Blog: News, Reviews, and Insights\n*   Technology Today: Your Daily Dose of Tech\n*   The Future is Now: Exploring the World of Technology\n*   Tech Talk: Unpacking the Latest Innovations\n\n**More Specific & Intriguing:**\n\n*   Decoding Tech: Making Sense of the Digital World\n*   Beyond the Gadgets: The",
        "type": "blog-title",
        "publish": false,
        "likes": [],
        "created_at": "2025-07-01T11:09:50.492Z",
        "updated_at": "2025-07-01T11:09:50.492Z"
    },
    {
        "id": 8,
        "user_id": "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
        "prompt": "Generate a blog title for the keyword blog in the category General.",
        "content": "Here are a few blog title options for a blog about blogs in the General category, ranging from straightforward to a bit more creative:\n\n**Straightforward:**\n\n*   The Blog Blog: Everything You Need to Know About Blogging\n*   Blogging Insights: Tips, Tricks, and Trends\n*   Your Guide to the World of Blogging\n\n**More Creative:**\n\n*   Beyond the Post: Exploring the Art of Blogging\n*   Blogosphere Unlocked: Navigating the World of Online Writing",
        "type": "blog-title",
        "publish": false,
        "likes": [],
        "created_at": "2025-07-01T11:08:10.450Z",
        "updated_at": "2025-07-01T11:08:10.450Z"
    },
    {
        "id": 7,
        "user_id": "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
        "prompt": "Write an article about AI With Coding in Short (500-800 word).",
        "content": "## AI and Coding: A Symbiotic Partnership Reshaping the Future\n\nArtificial intelligence (AI) and coding, once distinct disciplines, are now deeply intertwined, forging a powerful symbiotic relationship that's revolutionizing industries and accelerating innovation. Understanding this connection is crucial for anyone seeking to navigate the future of technology.\n\nAt its core, AI is the ability of a machine to mimic intelligent human behavior. This is achieved through algorithms, which are essentially sets of instructions meticulously crafted by programmers – coders. Coding, therefore, is the backbone of AI, providing the language and structure necessary to bring these algorithms to life.\n\n**Coding Fuels AI: Building the Foundation**\n\nAI models don't magically appear. They are built, trained, and deployed using code. Here's how:\n\n*   **Data Preprocessing:** Raw data, the lifeblood of AI, is often messy and unusable in its original form. Coders use programming languages like Python with libraries like Pandas and NumPy to clean, transform, and prepare this data for training. This involves handling missing values, removing inconsistencies, and formatting data into a suitable structure.\n*   **Model Development:** Coders utilize programming languages like Python and R, coupled with machine learning libraries like TensorFlow, PyTorch, and scikit-learn, to build and train AI models. These libraries provide pre-built functionalities and tools that simplify the process of creating complex algorithms.\n*   **Deployment and Integration:** Once trained, AI models need to be deployed and integrated into real-world applications. This involves writing code to connect the model to existing systems, handle user input, and present the results in a user-friendly manner.\n*   **Maintenance and Optimization:** AI models are not static entities. They require constant monitoring, maintenance, and optimization to ensure they remain accurate and effective. Coders play a vital role in identifying and addressing performance issues, retraining models with new data, and adapting them to changing requirements.\n\n**AI Empowers Coding: Revolutionizing Development**\n\nThe relationship isn't just one-way. AI is also transforming the way coding is done, making developers more efficient and productive.\n\n*   **Code Completion and Suggestion:** AI-powered tools like GitHub Copilot and Tabnine analyze code context and suggest code snippets, reducing repetitive tasks and accelerating development. These tools learn from vast code repositories and can predict what a developer is likely to write next, saving significant time and effort.\n*   **Automated Testing and Debugging:** AI can automate the process of testing code and identifying bugs. By analyzing code patterns and identifying potential vulnerabilities, AI tools can help developers catch errors early and improve code quality.\n*   **Code Generation:** AI is increasingly capable of generating code from natural language descriptions. This allows developers to focus on the higher-level aspects of software design and leave the more tedious coding tasks to AI.\n*   **Personalized Learning:** AI can personalize the learning experience for aspiring coders by tailoring educational content and providing individualized feedback. This can make learning to code more effective and engaging.\n\n**The Future: Collaboration and Specialization**\n\nThe future of AI and coding is one of increasing collaboration and specialization. As AI becomes more sophisticated, coders will need to focus on higher-level tasks such as designing AI architectures, managing data pipelines, and ensuring ethical considerations are addressed.\n\nThe demand for skilled professionals who understand both AI and coding is rapidly growing. Individuals with this skillset are well-positioned to lead the charge in developing innovative AI-powered solutions across a wide range of industries.\n\n**In conclusion,** AI and coding are not separate entities but rather two sides of the same coin. Coding provides the foundation for AI, while AI empowers coding, leading to a more efficient and innovative development process. Understanding this symbiotic relationship is essential for anyone seeking to thrive in the rapidly evolving landscape of technology. As AI continues to advance, the demand for skilled professionals who can bridge",
        "type": "article",
        "publish": false,
        "likes": [],
        "created_at": "2025-07-01T11:07:51.312Z",
        "updated_at": "2025-07-01T11:07:51.312Z"
    }
]


export const dummyPublishedCreationData = [
    {
        "id": 1,
        "user_id": "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
        "prompt": "Generate an image of A Boy is on Boat , and fishing in the style Anime style.",
        "content": ai_gen_img_1,
        "type": "image",
        "publish": true,
        "likes": [
            "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
            "user_2yaW5EHzeDfQbXdAJWYFnZo2bje"
        ],
        "created_at": "2025-06-19T09:02:25.035Z",
        "updated_at": "2025-06-19T09:58:37.552Z",
    },
    {
        "id": 2,
        "user_id": "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
        "prompt": "Generate an image of A Boy Riding a bicycle on road and bicycle is from year 2201  in the style Anime style.",
        "content": ai_gen_img_2,
        "type": "image",
        "publish": true,
        "likes": [
            "user_2yMX02PRbyMtQK6PebpjnxvRNIA",
            "user_2yaW5EHzeDfQbXdAJWYFnZo2bje"
        ],
        "created_at": "2025-06-19T08:16:54.614Z",
        "updated_at": "2025-06-19T09:58:40.072Z",
    },
    {
        "id": 3,
        "user_id": "user_2yaW5EHzeDfQbXdAJWYFnZo2bje",
        "prompt": "Generate an image of a boy riding a car on sky in the style Realistic.",
        "content": ai_gen_img_3,
        "type": "image",
        "publish": true,
        "likes": [
            "user_2yaW5EHzeDfQbXdAJWYFnZo2bje"
        ],
        "created_at": "2025-06-23T11:29:23.351Z",
        "updated_at": "2025-06-23T11:29:44.434Z",
        "__v": 1
    },
]