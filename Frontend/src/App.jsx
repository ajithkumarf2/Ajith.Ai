import React, { useState, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Layout from './Pages/Layout.jsx'
import WriteArticle from './Pages/WriteArticle.jsx'
import BlogTitles from './Pages/BlogTitles.jsx'
import BookTitles from './Pages/BookTitles.jsx'
import GenerativeImages from './Pages/GenerateImages.jsx'
import RemoveObject from './Pages/RemoveObject.jsx'
import RemoveBackground from './Pages/RemoveBackground.jsx'
import ReviewResume from './Pages/ReviewResume.jsx'
import Community from './Pages/Community.jsx'
import AllTools from './Pages/AllTools.jsx'
import BlogTopicIdeas from './Pages/BlogTopicIdeas.jsx'
import ImageBriefBlog from './Pages/ImageBriefBlog.jsx'
import BlogContent from './Pages/BlogContent.jsx'
import BlogOutline from './Pages/BlogOutline.jsx'
import HumanBlogPost from './Pages/HumanBlogPost.jsx'
import SeoBlogPost from './Pages/SeoBlogPost.jsx'
import AdvancedBlogPost from './Pages/AdvancedBlogPost.jsx'
import RewriteArticleKeywords from './Pages/RewriteArticleKeywords.jsx'
import QuickBlogPost from './Pages/QuickBlogPost.jsx'
import BlogCalendar from './Pages/BlogCalendar.jsx'
import YTScriptOutline from './Pages/YTScriptOutline.jsx'
import YTHookIntro from './Pages/YTHookIntro.jsx'
import YTResearchQuestions from './Pages/YTResearchQuestions.jsx'
import YTAudienceAnalysis from './Pages/YTAudienceAnalysis.jsx'
import FunnyShortScript from './Pages/FunnyShortScript.jsx'
import VideoIntroScript from './Pages/VideoIntroScript.jsx'
import ViralShortsReels from './Pages/ViralShortsReels.jsx'
import YTAllInOne from './Pages/YTAllInOne.jsx'
import YTScriptGenerator from './Pages/YTScriptGenerator.jsx'
import YTContentPlanner from './Pages/YTContentPlanner.jsx'
import YTTagGenerator from './Pages/YTTagGenerator.jsx'
import ExplainerVideoScript from './Pages/ExplainerVideoScript.jsx'
import YTShortsReelsCreator from './Pages/YTShortsReelsCreator.jsx'
import YTDescriptionTags from './Pages/YTDescriptionTags.jsx'
import YTScriptCreator from './Pages/YTScriptCreator.jsx'
import YTTitleThumbnail from './Pages/YTTitleThumbnail.jsx'
import YTTimestamps from './Pages/YTTimestamps.jsx'
import RewriteArticle from './Pages/RewriteArticle.jsx'
import ParaphraseContent from './Pages/ParaphraseContent.jsx'
import RewriteExtreme from './Pages/RewriteExtreme.jsx'
import RewritePlagiarismFree from './Pages/RewritePlagiarismFree.jsx'
import PodcastScript from './Pages/PodcastScript.jsx'
import KeywordCluster from './Pages/KeywordCluster.jsx'
import SeoGuide from './Pages/SeoGuide.jsx'
import QuoraAnswer from './Pages/QuoraAnswer.jsx'
import TopicalMap from './Pages/TopicalMap.jsx'
import MetaTags from './Pages/MetaTags.jsx'
import InstaBio from './Pages/InstaBio.jsx'
import SocialCalendar from './Pages/SocialCalendar.jsx'
import SocialReplies from './Pages/SocialReplies.jsx'
import MotivationalPost from './Pages/MotivationalPost.jsx'
import TiktokCaption from './Pages/TiktokCaption.jsx'
import Ads from './Pages/Ads.jsx'
import CodeHelper from './Pages/CodeHelper.jsx'
import WritingAssistant from './Pages/WritingAssistant.jsx'
import ImagePromptGenerator from './Pages/ImagePromptGenerator.jsx'
import RedbubbleSEOGenerator from './Pages/RedbubbleSEOGenerator.jsx'
import UGCAdScriptGenerator from './Pages/UGCAdScriptGenerator.jsx'
import InfluencerOutreachEmail from './Pages/InfluencerOutreachEmail.jsx'
import RefundReturnResponse from './Pages/RefundReturnResponse.jsx'
import SubscriptionRenewalEmail from './Pages/SubscriptionRenewalEmail.jsx'
import LoyaltyProgramIdeas from './Pages/LoyaltyProgramIdeas.jsx'
import ProductBuyingGuides from './Pages/ProductBuyingGuides.jsx'
import ProductDescription from './Pages/ProductDescription.jsx'
import InstagramAdCopy from './Pages/InstagramAdCopy.jsx'
import { useAuth } from '@clerk/clerk-react'
import { Toaster } from 'react-hot-toast'
import { MessageSquare } from 'lucide-react'
import FeedbackModal from './Components/FeedbackModal.jsx'
import PrintDesignPrompts from './Pages/PrintDesignPrompts.jsx'
import ColoringBookPrompts from './Pages/ColoringBookPrompts.jsx'
import ProfessionalHeadshots from './Pages/ProfessionalHeadshots.jsx'
import BookCoverPrompts from './Pages/BookCoverPrompts.jsx'
import WhiteboardVisuals from './Pages/WhiteboardVisuals.jsx'
import RealisticPortraits from './Pages/RealisticPortraits.jsx'
import LogoDesignIdeas from './Pages/LogoDesignIdeas.jsx'
import AIArtExplorer from './Pages/AIArtExplorer.jsx'
import LetterWriter from './Pages/LetterWriter.jsx'
import ResearchPaper from './Pages/ResearchPaper.jsx'
import ContentSimplifier from './Pages/ContentSimplifier.jsx'
import KidsScript from './Pages/KidsScript.jsx'
import WhiteboardScript from './Pages/WhiteboardScript.jsx'
import LiveStreamScript from './Pages/LiveStreamScript.jsx'
import TVBroadcastScript from './Pages/TVBroadcastScript.jsx'
import QuotesGenerator from './Pages/QuotesGenerator.jsx'
import TextImprover from './Pages/TextImprover.jsx'
import PaperWriterPro from './Pages/PaperWriterPro.jsx'
import PressRelease from './Pages/PressRelease.jsx'
import PodcastAdScript from './Pages/PodcastAdScript.jsx'
import SurveyInvitationEmails from './Pages/SurveyInvitationEmails.jsx'
import CustomerSurveys from './Pages/CustomerSurveys.jsx'
import EventInvitationEmails from './Pages/EventInvitationEmails.jsx'
import GTMStrategy from './Pages/GTMStrategy.jsx'
import CaseStudyGenerator from './Pages/CaseStudyGenerator.jsx'
import PinterestPin from './Pages/PinterestPin.jsx'
import TiktokViralAds from './Pages/TiktokViralAds.jsx'
import EmojiPuzzle from './Pages/EmojiPuzzle'
import TwoOptionQuiz from './Pages/TwoOptionQuiz'
import WouldYouRatherQuiz from './Pages/WouldYouRatherQuiz'
import MCQQuiz from './Pages/MCQQuiz'
import QuizGenerator from './Pages/QuizGenerator'
import ModuleContentCreator from './Pages/ModuleContentCreator'
import CourseOverview from './Pages/CourseOverview'
import CurriculumDesign from './Pages/CurriculumDesign'
import LessonPlanGenerator from './Pages/LessonPlanGenerator'
import LessonContent from './Pages/LessonContent'
import LessonWorksheet from './Pages/LessonWorksheet'
import ReadingPassageGenerator from './Pages/ReadingPassageGenerator'
import ScientificReportGenerator from './Pages/ScientificReportGenerator'
import ProjectProposalGenerator from './Pages/ProjectProposalGenerator'
import ReportWritingAssistant from './Pages/ReportWritingAssistant'
import HomeworkHelp from './Pages/HomeworkHelp'
import MathSolver from './Pages/MathSolver'
import StudyAssistant from './Pages/StudyAssistant'
import ResearchAssistant from './Pages/ResearchAssistant'
import GrammarStyleRewriter from './Pages/GrammarStyleRewriter'
import ContentSummarizer from './Pages/ContentSummarizer'
import PerformanceAppraisalLetter from './Pages/PerformanceAppraisalLetter'
import RelievingLetter from './Pages/RelievingLetter'
import EmployeeIceBreaker from './Pages/EmployeeIceBreaker'
import EmployeeRecognitionLetter from './Pages/EmployeeRecognitionLetter'
import EmployeeGrowthPlan from './Pages/EmployeeGrowthPlan'
import EmployeePerformanceReview from './Pages/EmployeePerformanceReview'
import CandidateReachOutEmail from './Pages/CandidateReachOutEmail'
import FunFridayIdeas from './Pages/FunFridayIdeas'
import InterviewFeedback from './Pages/InterviewFeedback'
import InterviewAssessment from './Pages/InterviewAssessment'
import ExitInterview from './Pages/ExitInterview'
import EmployeeReferralEmail from './Pages/EmployeeReferralEmail'
import EmployeeSurvey from './Pages/EmployeeSurvey'
import JobRejectionEmail from './Pages/JobRejectionEmail'
import OnBoardingEmail from './Pages/OnBoardingEmail'
import EmployeeConfirmationEmail from './Pages/EmployeeConfirmationEmail'
import InterviewSchedulingEmail from './Pages/InterviewSchedulingEmail'
import JobDescriptionGenerator from './Pages/JobDescriptionGenerator'
import AICallerPrompt from './Pages/AICallerPrompt'
import UserManualWriting from './Pages/UserManualWriting'
import SupportDocs from './Pages/SupportDocs'
import QualityAuditForm from './Pages/QualityAuditForm'
import FAQGenerator from './Pages/FAQGenerator'
import CustomerReviewResponse from './Pages/CustomerReviewResponse'
import CustomerObjections from './Pages/CustomerObjections'
import CannedResponses from './Pages/CannedResponses'
import CustomerSupportCall from './Pages/CustomerSupportCall'
import CallScriptsGenerator from './Pages/CallScriptsGenerator'
import TransactionalEmails from './Pages/TransactionalEmails'
import ProspectResearch from './Pages/ProspectResearch'
import OKRGenerator from './Pages/OKRGenerator'
import ElevatorPitch from './Pages/ElevatorPitch'
import DevelopSalesProcess from './Pages/DevelopSalesProcess'
import AnimationBreakdown from './Pages/AnimationBreakdown'
import CharacterBackgroundGen from './Pages/CharacterBackgroundGen'
import AnimationStory from './Pages/AnimationStory'
import AnimationIdeas from './Pages/AnimationIdeas'
import MusicVideoPrompts from './Pages/MusicVideoPrompts'
import HistoricalFactsScript from './Pages/HistoricalFactsScript'
import MovieTrailerScript from './Pages/MovieTrailerScript'
import FilmImagePrompts from './Pages/FilmImagePrompts'
import FilmScriptWriter from './Pages/FilmScriptWriter'
import SongLyricsDesigner from './Pages/SongLyricsDesigner'
import LinkedInLeadAds from './Pages/LinkedInLeadAds.jsx'
import TwitterAdCopy from './Pages/TwitterAdCopy.jsx'
import GoogleAdsPro from './Pages/GoogleAdsPro.jsx'
import UserPainPoints from './Pages/UserPainPoints.jsx'
import AdTargetingHelper from './Pages/AdTargetingHelper.jsx'
import CreativeAdCopy from './Pages/CreativeAdCopy.jsx'
import CodeConverter from './Pages/CodeConverter.jsx'
import CodeDocumentation from './Pages/CodeDocumentation.jsx'
import CodeGenerator from './Pages/CodeGenerator.jsx'
import CodeRefactor from './Pages/CodeRefactor.jsx'
import BugDetector from './Pages/BugDetector.jsx'
import CodeExplainer from './Pages/CodeExplainer.jsx'
import ProjectImplementationPlan from './Pages/ProjectImplementationPlan.jsx'
import PRDGenerator from './Pages/PRDGenerator.jsx'
import ProductPositioning from './Pages/ProductPositioning.jsx'
import ProductDemoScript from './Pages/ProductDemoScript.jsx'
import ProductRoadmapGenerator from './Pages/ProductRoadmapGenerator.jsx'
import TrendAnalysis from './Pages/TrendAnalysis.jsx'
import LegalMemo from './Pages/LegalMemo.jsx'
import CompetitiveLandscape from './Pages/CompetitiveLandscape.jsx'
import PersonaGenerator from './Pages/PersonaGenerator.jsx'
import BrandStrategy from './Pages/BrandStrategy.jsx'
import BusinessModel from './Pages/BusinessModel.jsx'
import BusinessIdea from './Pages/BusinessIdea.jsx'
import SloganGenerator from './Pages/SloganGenerator.jsx'
import DomainNameIdeas from './Pages/DomainNameIdeas.jsx'
import StorybrandModel from './Pages/StorybrandModel.jsx'
import StorySolveSell from './Pages/StorySolveSell.jsx'
import ThreeSsModel from './Pages/ThreeSsModel.jsx'
import FourPsModel from './Pages/FourPsModel.jsx'
import PastorModel from './Pages/PastorModel.jsx'
import PastPresentFuture from './Pages/PastPresentFuture.jsx'
import AidaModel from './Pages/AidaModel.jsx'
import PasModel from './Pages/PasModel.jsx'
import BabModel from './Pages/BabModel.jsx'
import ParModel from './Pages/ParModel.jsx'
import SolutionSavingsProof from './Pages/SolutionSavingsProof.jsx'
import StrongWeak from './Pages/StrongWeak.jsx'
import FriendExpert from './Pages/FriendExpert.jsx'
import ExclusiveInclusive from './Pages/ExclusiveInclusive.jsx'
import ExpectationSurprise from './Pages/ExpectationSurprise.jsx'
import FiveObjections from './Pages/FiveObjections.jsx'
import SixWsModel from './Pages/SixWsModel.jsx'
import FollowUpColdEmail from './Pages/FollowUpColdEmail.jsx'
import ColdEmail from './Pages/ColdEmail.jsx'
import NewsletterEmailPro from './Pages/NewsletterEmailPro.jsx'
import NewsletterEmail from './Pages/NewsletterEmail.jsx'
import LeadMagnetIdeas from './Pages/LeadMagnetIdeas.jsx'
import AbandonedCartEmails from './Pages/AbandonedCartEmails.jsx'
import EmailSubjectLines from './Pages/EmailSubjectLines.jsx'
import EmailSequenceGenerator from './Pages/EmailSequenceGenerator.jsx'
import PromotionEmail from './Pages/PromotionEmail.jsx'
import SalesEmailV2 from './Pages/SalesEmailV2.jsx'
import SalesEmailV1 from './Pages/SalesEmailV1.jsx'
import VideoScriptGenerator2D from './Pages/2dVideoScriptGenerator.jsx'
import VideoPromptGenerator2D from './Pages/2dVideoPromptGenerator.jsx'
import AnimationImagePrompts2D from './Pages/2dAnimationImagePrompts.jsx'
import AnimationCharacters2D from './Pages/2dAnimationCharacters.jsx'
import AnimationStoryGenerator2D from './Pages/2dAnimationStoryGenerator.jsx'
import KidsStoryIdeas2D from './Pages/2dKidsStoryIdeas.jsx'
import LandingPageVisualizer from './Pages/LandingPageVisualizer.jsx'
import FullServicePageContent from './Pages/FullServicePageContent.jsx'
import ServiceDescriptions from './Pages/ServiceDescriptions.jsx'
import AboutUsPageBuilder from './Pages/AboutUsPageBuilder.jsx'
import SeoServicePage from './Pages/SeoServicePage.jsx'
import CreativeHomePage from './Pages/CreativeHomePage.jsx'
import CharacterGenerator3D from './Pages/3dCharacterGenerator.jsx'
import StoryGenerator3D from './Pages/3dStoryGenerator.jsx'
import KidsStoryIdeas3D from './Pages/3dKidsStoryIdeas.jsx'
import SceneScriptWriter from './Pages/SceneScriptWriter.jsx'
import SceneListCrafter from './Pages/SceneListCrafter.jsx'
import BeatSheetGenerator from './Pages/BeatSheetGenerator.jsx'
import CharacterDevelopment from './Pages/CharacterDevelopment.jsx'
import ActBreakdown from './Pages/ActBreakdown.jsx'
import MovieSynopsisGenerator from './Pages/MovieSynopsisGenerator.jsx'
import CharacterSummaryBuilder from './Pages/CharacterSummaryBuilder.jsx'
import MovieThemeCreator from './Pages/MovieThemeCreator.jsx'
import LoglineCreator from './Pages/LoglineCreator.jsx'
import AmazonNicheFinder from './Pages/AmazonNicheFinder.jsx'
import PromptGenerator from './Pages/PromptGenerator.jsx'
import BrainstormIdeas from './Pages/BrainstormIdeas.jsx'
import BusinessNameGenerator from './Pages/BusinessNameGenerator.jsx'
import NicheIdeaGenerator from './Pages/NicheIdeaGenerator.jsx'
import ReviewGenerator from './Pages/ReviewGenerator.jsx'
import ResumeBuilderJD from './Pages/ResumeBuilderJD.jsx'
import JobInterviewPrep from './Pages/JobInterviewPrep.jsx'
import ResumeWriter from './Pages/ResumeWriter.jsx'
import CoverLetterCrafting from './Pages/CoverLetterCrafting.jsx'
import ThankYouNoteCreator from './Pages/ThankYouNoteCreator.jsx'
import TravelItineraryPlanner from './Pages/TravelItineraryPlanner.jsx'
import WorkOutPlanGenerator from './Pages/WorkOutPlanGenerator.jsx'
import SocialMediaBioGenerator from './Pages/SocialMediaBioGenerator.jsx'
import RecipeSuggestions from './Pages/RecipeSuggestions.jsx'
import BudgetPlanner from './Pages/BudgetPlanner.jsx'
import BalancedDietChart from './Pages/BalancedDietChart.jsx'
import LanguageTranslator from './Pages/LanguageTranslator.jsx'
import GrammarChecker from './Pages/GrammarChecker.jsx'
import ExcelFormulaGenerator from './Pages/ExcelFormulaGenerator.jsx'
import CreativeWriting from './Pages/CreativeWriting.jsx'
import BookSummarizer from './Pages/BookSummarizer.jsx'
import YTDescriptionShort from './Pages/YTDescriptionShort.jsx'
import YTDescriptionTutorial from './Pages/YTDescriptionTutorial.jsx'
import YouTubeTagsGenerator from './Pages/YouTubeTagsGenerator.jsx'


const App = () => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <div>
      <Toaster />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/ai' element={<Layout/>}>
          <Route index element={<AllTools/>}/>
          <Route path='write-article' element={<WriteArticle/>}/>
          <Route path='blog-titles' element={<BlogTitles/>}/>
          <Route path='blog-topic-ideas' element={<BlogTopicIdeas/>}/>
          <Route path='image-brief-blog' element={<ImageBriefBlog/>}/>
          <Route path='blog-content' element={<BlogContent/>}/>
          <Route path='blog-outline' element={<BlogOutline/>}/>
          <Route path='human-blog-post' element={<HumanBlogPost/>}/>
          <Route path='seo-blog-post' element={<SeoBlogPost/>}/>
          <Route path='advanced-blog-post' element={<AdvancedBlogPost/>}/>
          <Route path='rewrite-with-keywords' element={<RewriteArticleKeywords/>}/>
          <Route path='quick-blog-post' element={<QuickBlogPost/>}/>
          <Route path='blog-calendar' element={<BlogCalendar/>}/>
          <Route path='yt-script-outline' element={<YTScriptOutline/>}/>
          <Route path='yt-hook-intro' element={<YTHookIntro/>}/>
          <Route path='yt-research-questions' element={<YTResearchQuestions/>}/>
          <Route path='yt-audience-analysis' element={<YTAudienceAnalysis/>}/>
          <Route path='funny-short-script' element={<FunnyShortScript/>}/>
          <Route path='video-intro-script' element={<VideoIntroScript/>}/>
          <Route path='script-podcasting' element={<PodcastScript/>}/>
          <Route path='viral-shorts-reels' element={<ViralShortsReels/>}/>
          <Route path='yt-all-in-one' element={<YTAllInOne />}/>
          <Route path='yt-script-generator' element={<YTScriptGenerator />}/>
          <Route path='yt-content-planner' element={<YTContentPlanner />}/>
          <Route path='yt-tag-generator' element={<YTTagGenerator />}/>
          <Route path='yt-explainer-script' element={<ExplainerVideoScript />}/>
          <Route path='yt-shorts-reels-creator' element={<YTShortsReelsCreator />}/>
          <Route path='yt-description-tags' element={<YTDescriptionTags />}/>
          <Route path='yt-script-creator' element={<YTScriptCreator />}/>
          <Route path='yt-title-thumbnail' element={<YTTitleThumbnail />}/>
          <Route path='yt-timestamps' element={<YTTimestamps />}/>
          <Route path='book-titles' element={<BookTitles/>}/>
          <Route path='generate-images' element={<GenerativeImages/>}/>
          <Route path='remove-background' element={<RemoveBackground/>}/>
          <Route path='remove-object' element={<RemoveObject/>}/>
          <Route path='rewrite-article' element={<RewriteArticle/>}/>
          <Route path='paraphrase' element={<ParaphraseContent/>}/>
          <Route path='rewrite-extreme' element={<RewriteExtreme/>}/>
          <Route path='rewrite-plagiarism-free' element={<RewritePlagiarismFree/>}/>
          <Route path='podcast-script' element={<PodcastScript/>}/>
          <Route path='keyword-cluster' element={<KeywordCluster />} />
          <Route path='seo-guide' element={<SeoGuide />} />
          <Route path='quora-answer' element={<QuoraAnswer />} />
          <Route path='topical-map' element={<TopicalMap />} />
          <Route path='meta-tags' element={<MetaTags />} />
          <Route path='insta-bio' element={<InstaBio />} />
          <Route path='social-calendar' element={<SocialCalendar />} />
          <Route path='social-replies' element={<SocialReplies />} />
          <Route path='motivational-post' element={<MotivationalPost />} />
          <Route path='tiktok-caption' element={<TiktokCaption />} />
          <Route path='ads' element={<Ads />} />
          <Route path='code' element={<CodeHelper />} />
          <Route path='writing-assistant' element={<WritingAssistant />} />
          <Route path='image-prompts' element={<ImagePromptGenerator />} />
          <Route path='redbubble-seo' element={<RedbubbleSEOGenerator/>}/>
          <Route path='ugc-script' element={<UGCAdScriptGenerator/>}/>
          <Route path='influencer-outreach' element={<InfluencerOutreachEmail/>}/>
          <Route path='refund-response' element={<RefundReturnResponse/>}/>
          <Route path='renewal-reminder' element={<SubscriptionRenewalEmail/>}/>
          <Route path='loyalty-ideas' element={<LoyaltyProgramIdeas/>}/>
          <Route path='buying-guide' element={<ProductBuyingGuides/>}/>
          <Route path='product-description' element={<ProductDescription/>}/>
          <Route path='ad-copy' element={<InstagramAdCopy/>}/>
          <Route path='review-resume' element={<ReviewResume/>}/>
          <Route path='print-design-prompts' element={<PrintDesignPrompts/>}/>
          <Route path='coloring-book-prompts' element={<ColoringBookPrompts/>}/>
          <Route path='professional-headshots' element={<ProfessionalHeadshots/>}/>
          <Route path='book-cover-prompts' element={<BookCoverPrompts/>}/>
          <Route path='whiteboard-visuals' element={<WhiteboardVisuals/>}/>
          <Route path='realistic-portraits' element={<RealisticPortraits/>}/>
          <Route path='logo-design-ideas' element={<LogoDesignIdeas/>}/>
          <Route path='ai-art-explorer' element={<AIArtExplorer/>}/>
          <Route path='letter-writer' element={<LetterWriter/>}/>
          <Route path='research-paper' element={<ResearchPaper/>}/>
          <Route path='content-simplifier' element={<ContentSimplifier/>}/>
          <Route path='kids-script-generator' element={<KidsScript/>}/>
          <Route path='whiteboard-animation-script' element={<WhiteboardScript/>}/>
          <Route path='live-stream-script' element={<LiveStreamScript/>}/>
          <Route path='tv-broadcast-script' element={<TVBroadcastScript/>}/>
          <Route path='quotes-generator' element={<QuotesGenerator/>}/>
          <Route path='text-improver' element={<TextImprover/>}/>
          <Route path='paper-writer-pro' element={<PaperWriterPro/>}/>
          <Route path='press-release' element={<PressRelease/>}/>
          <Route path='podcast-ad-script' element={<PodcastAdScript/>}/>
          <Route path='survey-emails' element={<SurveyInvitationEmails/>}/>
          <Route path='customer-surveys' element={<CustomerSurveys/>}/>
          <Route path='event-invitation-emails' element={<EventInvitationEmails/>}/>
          <Route path='gtm-strategy' element={<GTMStrategy/>}/>
          <Route path='case-study-generator' element={<CaseStudyGenerator/>}/>
          <Route path='pinterest-pin' element={<PinterestPin/>}/>
          <Route path='tiktok-viral-ads' element={<TiktokViralAds/>}/>
          <Route path='linkedin-lead-ads' element={<LinkedInLeadAds/>}/>
          <Route path='twitter-ad-copy' element={<TwitterAdCopy/>}/>
          <Route path='google-ads-pro' element={<GoogleAdsPro/>}/>
          <Route path='user-pain-points' element={<UserPainPoints/>}/>
          <Route path='ad-targeting-helper' element={<AdTargetingHelper/>}/>
          <Route path='creative-ad-copy' element={<CreativeAdCopy/>}/>
          <Route path='code-converter' element={<CodeConverter/>}/>
          <Route path='code-documentation' element={<CodeDocumentation/>}/>
          <Route path='code-generator' element={<CodeGenerator/>}/>
          <Route path='code-refactor' element={<CodeRefactor/>}/>
          <Route path='bug-detector' element={<BugDetector/>}/>
          <Route path='code-explainer' element={<CodeExplainer/>}/>
          <Route path='implementation-plan' element={<ProjectImplementationPlan/>}/>
          <Route path='prd-generator' element={<PRDGenerator/>}/>
          <Route path='product-positioning' element={<ProductPositioning/>}/>
          <Route path='demo-script' element={<ProductDemoScript/>}/>
          <Route path='product-roadmap' element={<ProductRoadmapGenerator/>}/>
          <Route path='trend-analysis' element={<TrendAnalysis/>}/>
          <Route path='legal-memo' element={<LegalMemo/>}/>
          <Route path='competitive-landscape' element={<CompetitiveLandscape/>}/>
          <Route path='persona-generator' element={<PersonaGenerator/>}/>
          <Route path='brand-strategy' element={<BrandStrategy/>}/>
          <Route path='business-model' element={<BusinessModel/>}/>
          <Route path='business-idea' element={<BusinessIdea/>}/>
          <Route path='domain-name-ideas' element={<DomainNameIdeas/>}/>
          <Route path='storybrand-model' element={<StorybrandModel/>}/>
          <Route path='story-solve-sell' element={<StorySolveSell/>}/>
          <Route path='3ss-model' element={<ThreeSsModel/>}/>
          <Route path='4ps-narrative' element={<FourPsModel/>}/>
          <Route path='pastor-model' element={<PastorModel/>}/>
          <Route path='past-present-future' element={<PastPresentFuture/>}/>
          <Route path='aida-model' element={<AidaModel/>}/>
          <Route path='pas-model' element={<PasModel/>}/>
          <Route path='bab-model' element={<BabModel/>}/>
          <Route path='par-model' element={<ParModel/>}/>
          <Route path='solution-savings-proof' element={<SolutionSavingsProof/>}/>
          <Route path='strong-weak' element={<StrongWeak/>}/>
          <Route path='friend-expert' element={<FriendExpert/>}/>
          <Route path='exclusive-inclusive' element={<ExclusiveInclusive/>}/>
          <Route path='expectation-surprise' element={<ExpectationSurprise/>}/>
          <Route path='five-objections' element={<FiveObjections/>}/>
          <Route path='six-ws-model' element={<SixWsModel/>}/>
          <Route path='follow-up-cold-email' element={<FollowUpColdEmail/>}/>
          <Route path='cold-email' element={<ColdEmail/>}/>
          <Route path='newsletter-email-pro' element={<NewsletterEmailPro/>}/>
          <Route path='newsletter-email' element={<NewsletterEmail/>}/>
          <Route path='lead-magnet-ideas' element={<LeadMagnetIdeas/>}/>
          <Route path='abandoned-cart-emails' element={<AbandonedCartEmails/>}/>
          <Route path='email-subject-lines' element={<EmailSubjectLines/>}/>
          <Route path='email-sequence-generator' element={<EmailSequenceGenerator/>}/>
          <Route path='promotion-email' element={<PromotionEmail/>}/>
          <Route path='sales-email-v2' element={<SalesEmailV2/>}/>
          <Route path='sales-email-v1' element={<SalesEmailV1/>}/>
          <Route path='2d-video-script' element={<VideoScriptGenerator2D/>}/>
          <Route path='2d-video-prompt' element={<VideoPromptGenerator2D/>}/>
          <Route path='2d-image-prompts' element={<AnimationImagePrompts2D/>}/>
          <Route path='2d-characters-generator' element={<AnimationCharacters2D/>}/>
          <Route path='2d-story-generator' element={<AnimationStoryGenerator2D/>}/>
          <Route path='2d-kids-story-ideas' element={<KidsStoryIdeas2D/>}/>

          <Route path='landing-page-visualizer' element={<LandingPageVisualizer/>}/>
          <Route path='full-service-page' element={<FullServicePageContent/>}/>
          <Route path='service-descriptions' element={<ServiceDescriptions/>}/>
          <Route path='about-us-builder' element={<AboutUsPageBuilder/>}/>
          <Route path='seo-service-page' element={<SeoServicePage/>}/>
          <Route path='creative-home-page' element={<CreativeHomePage/>}/>
          <Route path='3d-character-generator' element={<CharacterGenerator3D />} />
          <Route path='3d-story-generator' element={<StoryGenerator3D />} />
          <Route path='3d-kids-story-ideas' element={<KidsStoryIdeas3D />} />
          <Route path='scene-script-writer' element={<SceneScriptWriter />} />
          <Route path='scene-list-crafter' element={<SceneListCrafter />} />
          <Route path='beat-sheet-generator' element={<BeatSheetGenerator />} />
          <Route path='character-development' element={<CharacterDevelopment />} />
          <Route path='act-breakdown' element={<ActBreakdown />} />
          <Route path='movie-synopsis-generator' element={<MovieSynopsisGenerator />} />
          <Route path='character-summary-builder' element={<CharacterSummaryBuilder />} />
          <Route path='movie-theme-creator' element={<MovieThemeCreator />} />
          <Route path='logline-creator' element={<LoglineCreator />} />
          <Route path='amazon-niche-finder' element={<AmazonNicheFinder />} />
          <Route path='prompt-generator' element={<PromptGenerator />} />
          <Route path='brainstorm-ideas' element={<BrainstormIdeas />} />
          <Route path='business-name-generator' element={<BusinessNameGenerator />} />
          <Route path='niche-idea-generator' element={<NicheIdeaGenerator />} />
            <Route path='review-generator' element={<ReviewGenerator />} />
            <Route path='resume-builder-jd' element={<ResumeBuilderJD />} />
            <Route path='job-interview-prep' element={<JobInterviewPrep />} />
            <Route path='resume-writer' element={<ResumeWriter />} />
            <Route path='cv-cover-letter-crafting' element={<CoverLetterCrafting />} />
            <Route path='thank-you-note-creator' element={<ThankYouNoteCreator />} />
            <Route path='travel-itinerary-planner' element={<TravelItineraryPlanner />} />
            <Route path='workout-plan-guide' element={<WorkOutPlanGenerator />} />
            <Route path='social-media-bio-generator' element={<SocialMediaBioGenerator />} />
            <Route path='recipe-suggestions' element={<RecipeSuggestions />} />
            <Route path='budget-planner' element={<BudgetPlanner />} />
            <Route path='balanced-diet-chart' element={<BalancedDietChart />} />
            <Route path='language-translator' element={<LanguageTranslator />} />
            <Route path='grammar-checker' element={<GrammarChecker />} />
            <Route path='excel-formula-generator' element={<ExcelFormulaGenerator />} />
            <Route path='creative-writing' element={<CreativeWriting />} />
            <Route path='book-summarizer' element={<BookSummarizer />} />
            <Route path='yt-description-short' element={<YTDescriptionShort />} />
            <Route path='yt-description-tutorial' element={<YTDescriptionTutorial />} />
            <Route path='youtube-tags-generator' element={<YouTubeTagsGenerator />} />
            <Route path='emoji-puzzle' element={<EmojiPuzzle />} />
            <Route path='two-option-quiz' element={<TwoOptionQuiz />} />
            <Route path='would-you-rather-quiz' element={<WouldYouRatherQuiz />} />
            <Route path='mcq-quiz' element={<MCQQuiz />} />
            <Route path='quiz-generator' element={<QuizGenerator />} />
            <Route path='module-content-creator' element={<ModuleContentCreator />} />
            <Route path='course-overview' element={<CourseOverview />} />
            <Route path='curriculum-design' element={<CurriculumDesign />} />
            <Route path='lesson-plan-generator' element={<LessonPlanGenerator />} />
            <Route path='lesson-content' element={<LessonContent />} />
            <Route path='lesson-worksheet' element={<LessonWorksheet />} />
            <Route path='reading-passage-generator' element={<ReadingPassageGenerator />} />
            <Route path='scientific-report' element={<ScientificReportGenerator />} />
            <Route path='project-proposal' element={<ProjectProposalGenerator />} />
            <Route path='report-writing-assistant' element={<ReportWritingAssistant />} />
            <Route path='homework-help' element={<HomeworkHelp />} />
            <Route path='math-solver' element={<MathSolver />} />
            <Route path='study-assistant' element={<StudyAssistant />} />
            <Route path='research-assistant' element={<ResearchAssistant />} />
            <Route path='grammar-style-rewriter' element={<GrammarStyleRewriter />} />
            <Route path='content-summarizer' element={<ContentSummarizer />} />
            <Route path='performance-appraisal-letter' element={<PerformanceAppraisalLetter />} />
            <Route path='relieving-letter' element={<RelievingLetter />} />
            <Route path='employee-ice-breaker' element={<EmployeeIceBreaker />} />
            <Route path='employee-recognition-letter' element={<EmployeeRecognitionLetter />} />
            <Route path='employee-growth-plan' element={<EmployeeGrowthPlan />} />
            <Route path='employee-performance-review' element={<EmployeePerformanceReview />} />
            <Route path='candidate-reach-out-email' element={<CandidateReachOutEmail />} />
            <Route path='fun-friday-ideas' element={<FunFridayIdeas />} />
            <Route path='interview-feedback' element={<InterviewFeedback />} />
            <Route path='interview-assessment' element={<InterviewAssessment />} />
            <Route path='exit-interview' element={<ExitInterview />} />
            <Route path='employee-referral-email' element={<EmployeeReferralEmail />} />
            <Route path='employee-survey' element={<EmployeeSurvey />} />
            <Route path='job-rejection-email' element={<JobRejectionEmail />} />
            <Route path='on-boarding-email' element={<OnBoardingEmail />} />
            <Route path='employee-confirmation-email' element={<EmployeeConfirmationEmail />} />
            <Route path='interview-scheduling-email' element={<InterviewSchedulingEmail />} />
            <Route path='job-description-generator' element={<JobDescriptionGenerator />} />
            <Route path='ai-caller-prompt' element={<AICallerPrompt />} />
            <Route path='user-manual-writing' element={<UserManualWriting />} />
            <Route path='support-docs' element={<SupportDocs />} />
            <Route path='quality-audit-form' element={<QualityAuditForm />} />
            <Route path='faq-generator' element={<FAQGenerator />} />
            <Route path='customer-review-response' element={<CustomerReviewResponse />} />
            <Route path='customer-objections' element={<CustomerObjections />} />
            <Route path='canned-responses' element={<CannedResponses />} />
            <Route path='customer-support-call' element={<CustomerSupportCall />} />
            <Route path='call-scripts-generator' element={<CallScriptsGenerator />} />
            <Route path='transactional-emails' element={<TransactionalEmails />} />
            <Route path='prospect-research' element={<ProspectResearch />} />
            <Route path='okr-generator' element={<OKRGenerator />} />
            <Route path='elevator-pitch' element={<ElevatorPitch />} />
            <Route path='develop-sales-process' element={<DevelopSalesProcess />} />
            <Route path='animation-breakdown' element={<AnimationBreakdown />} />
          <Route path='character-generator' element={<CharacterBackgroundGen />} />
          <Route path='animation-story' element={<AnimationStory />} />
          <Route path='animation-ideas' element={<AnimationIdeas />} />
          <Route path='music-video-prompts' element={<MusicVideoPrompts />} />
          <Route path='historical-facts' element={<HistoricalFactsScript />} />
          <Route path='movie-trailer' element={<MovieTrailerScript />} />
          <Route path='film-image-prompts' element={<FilmImagePrompts />} />
          <Route path='film-script-writer' element={<FilmScriptWriter />} />
          <Route path='song-lyrics-designer' element={<SongLyricsDesigner />} />

          <Route path='slogan-generator' element={<SloganGenerator/>}/>
          <Route path='community' element={<Community/>}/>
        </Route>
      </Routes>
      {/* Floating Feedback Button */}
      <button 
        onClick={() => setIsFeedbackOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 bg-[#3B82F6] hover:bg-blue-700 text-white rounded-l-md px-2.5 py-4 flex flex-col items-center gap-3 cursor-pointer shadow-lg z-50 transition-colors"
      >
        <MessageSquare size={20} className="text-white" />
        <span 
          style={{ writingMode: 'vertical-rl' }} 
          className="text-sm font-medium tracking-wide"
        >
          Feedback
        </span>
      </button>

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </div>
  )
}

export default App
