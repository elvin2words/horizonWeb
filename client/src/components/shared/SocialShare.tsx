import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SocialShare = () => {
  const { t } = useTranslation();
  const [shareLink] = useState("https://horizon.travel/share/u38a92");
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      toast({
        title: t("social.linkCopied"),
        description: t("social.linkCopiedToClipboard"),
        duration: 3000,
      });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        title: t("common.error"),
        description: t("social.failedToCopyLink"),
        variant: "destructive",
        duration: 3000,
      });
    });
  };
  
  const handleShareToSocial = (platform: string) => {
    toast({
      title: t("social.sharingTo", { platform }),
      description: t("social.openingShareDialog"),
      duration: 3000,
    });
    
    // In a real implementation, this would open a sharing dialog or redirect to the platform's sharing page
    console.log(`Sharing to ${platform}: ${shareLink}`);
  };

  return (
    <section className="py-12 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-neutral text-center">
          {t("social.title")}
        </h2>
        <p className="text-gray-600 mb-8 text-center">
          {t("social.subtitle")}
        </p>
        
        {/* Shareable Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {/* Victoria Falls view */}
          <div className="relative group overflow-hidden rounded-lg">
            <img 
              src="https://pixabay.com/get/gc714ddff1c76eda8474a501b9c0c80f466debdd704b42c195528986c1e1b862494b4cd48f6d7907cfd91ce1cd2cad487acc78820910ed2dbe3312224faecdfa6_1280.jpg" 
              alt="Victoria Falls view" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                className="bg-white rounded-full p-2 mr-2"
                onClick={() => handleShareToSocial("Social Media")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Zambezi sunset */}
          <div className="relative group overflow-hidden rounded-lg">
            <img 
              src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" 
              alt="Zambezi sunset" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                className="bg-white rounded-full p-2 mr-2"
                onClick={() => handleShareToSocial("Social Media")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Safari with elephants */}
          <div className="relative group overflow-hidden rounded-lg">
            <img 
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" 
              alt="Safari with elephants" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                className="bg-white rounded-full p-2 mr-2"
                onClick={() => handleShareToSocial("Social Media")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Aerial view */}
          <div className="relative group overflow-hidden rounded-lg">
            <img 
              src="https://pixabay.com/get/gf31e82efd1f683072ee2f6665adcdbb6632d1f6e9558a271559f96d6c28e9e85be095be1bd92e8942bc06b905a4393e72f72ab85a8a4a57d3ce108997003a984_1280.jpg" 
              alt="Aerial view" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                className="bg-white rounded-full p-2 mr-2"
                onClick={() => handleShareToSocial("Social Media")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neutral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Share Options */}
        <div className="bg-gray-50 rounded-lg p-6 max-w-lg mx-auto text-center">
          <h3 className="font-bold text-lg mb-4">
            {t("social.shareOnSocial")}
          </h3>
          
          <div className="flex justify-center space-x-6 mb-6">
            <button 
              className="flex flex-col items-center"
              onClick={() => handleShareToSocial("WeChat")}
            >
              <div className="bg-[#25D366] text-white w-12 h-12 rounded-full flex items-center justify-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.156 3.207c-1.863.747-3.443 1.97-4.458 3.918 0 0-1.645 3.918.116 4.941 1.762 1.023 3.576-.583 4.754-2.131.606-.747.874-1.67 1.027-2.592.152-.923-.152-1.84-.757-2.416-.605-.575-1.493-.922-2.417-.922 0 0 .876-1.023 1.762-.923.885.1 1.876.747 2.417 1.494.542.748 1.048 1.67 1.237 2.592.19.922-.263 1.97-.921 2.591-.659.624-1.538.923-2.417.923 0 0 1.57.583 2.922.23 1.351-.352 2.76-1.145 3.58-2.342.82-1.198 1.036-2.67.857-4.164-.18-1.494-.767-2.991-1.81-4.087-1.045-1.096-2.482-1.793-4.023-1.97-1.541-.176-3.19.176-4.6.872-1.41.698-2.614 1.794-3.406 3.112l-.001-.001c-.79 1.319-1.177 2.815-1.195 4.385-.017 1.57.352 3.215 1.123 4.534.77 1.319 1.898 2.416 3.288 3.112 1.39.7 2.936.93 4.457.7 1.52-.225 3.01-.926 4.109-1.925.198-.174.38-.365.548-.57M9.09 4.67c.462 0 .837.374.837.835 0 .462-.375.836-.837.836-.461 0-.836-.374-.836-.836 0-.46.375-.835.836-.835z"/>
                </svg>
              </div>
              <span className="text-sm">WeChat</span>
            </button>
            
            <button 
              className="flex flex-col items-center"
              onClick={() => handleShareToSocial("Weibo")}
            >
              <div className="bg-[#1DA1F2] text-white w-12 h-12 rounded-full flex items-center justify-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 16.9c0-.1-.1-.3-.2-.4 0 0 0-.1 0-.1 0-.1-.1-.2-.1-.3 0-.1-.1-.1-.1-.2-.1-.1-.1-.2-.2-.3-.1-.1-.2-.2-.3-.2 0 0-.1 0-.1-.1-.2-.1-.5-.1-.7-.1h-.2c.8-1.3 1.4-2.7 1.6-4.3.3-1.8-.1-3.2-1.1-4.1-1.5-1.1-3.4-1.2-5.2-.2.3-1.5 0-2.7-1-3.6C13.6 2.4 12.8 2 12 2c-1.8 0-3.4.8-4.7 2C5.5 6.1 4.8 8.8 4.3 12.1c-.4 3.5-.1 6.6 1 9.4.8 1.8 2.5 2.2 3.9.7 0 0 .1-.1 0 0 1.1 1.4 2.5 1.9 4.1 1.6 1.6-.3 2.9-1.6 3.6-3.4h.3c.5 0 .9-.1 1.4-.2.4-.1.8-.2 1.2-.4.5-.2 1-.6 1.4-1.1.3-.5.5-1.1.6-1.7 0-.1.1-.1.1-.2.1 0 .1-.1.1-.2v-.7zm-11 1.6c-.2 1.8-1.1 3.2-2.3 3.7-1.2.5-2.5 0-3.5-1.6-1.6-2.5-1.9-5.3-1.5-8.5.4-3 1-5.5 2.5-7.2 1-1.1 2.3-1.7 3.7-1.3 1.8.5 2.2 2.3 2 4.6-.2 1.1-.5 2.2-.9 3.2-.1.2-.2.5-.4.8 1.1.4 1.9 1 2.5 1.8.5 1-.1 2.7-2.1 4.5zm5.5-2.1c-.8.4-1.9.5-2.7.3 0 0-.9-.2-1.3.8-.3.7.2 1.9 1.5 2.3.9.3 1.9.2 2.8-.2 1.1-.5 1.6-1.3 1.7-2.7.1-1-.6-1.9-2-2.5.4.6.4 1.3 0 2zm.3-9.1c-.1-.1-.1-.2-.2-.3-.4-.4-.8-.7-1.3-.8-.7-.1-1.4 0-2.1.3-1.4.6-2.3 1.5-2.8 2.9-.2.6-.3 1.3-.2 2 .1 1.2.7 2 1.9 2.3.8.2 1.4.2 2-.2 1.3-.7 2.1-1.9 2.3-3.3.3-1-.1-2-.5-2.9h-.1zM8.8 18.2c-1.4 0-2.6-.8-2.6-1.8s1.2-1.8 2.6-1.8 2.6.8 2.6 1.8-1.2 1.8-2.6 1.8zm1-2.8c-.3 0-.6.2-.6.4s.3.4.6.4.6-.2.6-.4-.3-.4-.6-.4zm-1.2.6c-.1 0-.1 0 0 0-.1-.2-.3-.3-.5-.3s-.5.2-.5.4c0 .2.3.4.6.4.1 0 .2 0 .3-.1.1-.1.2-.1.2-.2-.1 0-.1-.1-.1-.2z"/>
                </svg>
              </div>
              <span className="text-sm">Weibo</span>
            </button>
            
            <button 
              className="flex flex-col items-center"
              onClick={() => handleShareToSocial("Xiaohongshu")}
            >
              <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 22.1c-.3 0-.5 0-.8-.1h1.7c-.3.1-.6.1-.9.1zm8.3-8.3l-.6-.9.6.9zM4.9 17.8c-.1-.2-.3-.4-.4-.6.2.2.3.4.4.6zm15.7-4.6c0-.1-.1-.3-.2-.4l.2.4zM7.6 21.2c-.2-.1-.5-.3-.7-.5.2.2.5.3.7.5zM21 16.9c0-.1-.1-.2-.1-.3.1.1.1.2.1.3zm.3-1.8v.1c0-.1-.1-.1-.1-.2 0 0 .1 0 .1.1zM20 13.4zM7.4 3.8c.2-.1.4-.2.6-.4-.2.1-.4.3-.6.4zM6.5 4.4zM5.7 5.1c-.1.1-.3.2-.4.4.1-.2.2-.3.4-.4zM5 6c-.1.1-.2.3-.3.4.1-.2.2-.3.3-.4zm-.9 1.6c0 .1-.1.3-.1.4 0-.1.1-.3.1-.4zM4 8zM3.7 9.3v.2-.2zm-.1.9c0 .2 0 .5.1.7-.1-.2-.1-.5-.1-.7.1 0 .1 0 0 0zM4 12c0 .1.1.3.1.4 0-.1-.1-.3-.1-.4zm.4 1.3c.1.2.1.3.2.5-.1-.2-.1-.3-.2-.5zm.9 1.7c.1.1.2.3.3.4 0-.1-.2-.3-.3-.4zm1.2 1.4c.1.1.3.2.4.3-.2-.1-.3-.2-.4-.3zm1.5 1.1c.2.1.3.2.5.2-.2 0-.3-.2-.5-.2zm2.1.8h.3c-.1 0-.2 0-.3-.1.1 0 0 .1 0 .1zm10.3-7.3zM9.5 3.2c.4-.1.8-.1 1.2-.2-.4.1-.8.1-1.2.2zm-1.9.7c.3-.1.5-.2.8-.3-.3.1-.5.2-.8.3zm9.8 12.3c1.8-1.9 2.9-4.4 2.9-7.2 0-5.8-4.7-10.5-10.5-10.5-1.9 0-3.7.5-5.3 1.4 2-1.1 4.3-1.8 6.7-1.8 6.9 0 12.8 5.1 13.8 11.8v-.4c0 .1 0 .2-.1.3-1.4 4-4.3 6.9-7.5 6.4zM21 13.4v-.1.1zm-.4-1.7c-.1-.1-.1-.2-.2-.3l.2.3zM11.5 1c.2 0 .4 0 .6-.1 1.8 0 3.5.5 5 1.3-.2-.1-.4-.2-.5-.2-1.1-.6-2.3-1-3.6-1.1-.5 0-1 0-1.5.1zM8.6 2c.5-.2 1-.3 1.5-.5-.5.2-1 .3-1.5.5zm-2.5 1.2c.3-.2.7-.4 1-.5-.3.1-.7.3-1 .5zm-1.3.8c.1-.1.3-.2.4-.2-.1.1-.3.1-.4.2zm-.8.6c.2-.1.3-.2.5-.3-.2.1-.3.2-.5.3zm-1.6 1.7c.1-.1.1-.2.2-.3-.1.1-.1.2-.2.3zm-.6.9c.1-.1.2-.3.3-.4-.1.1-.2.3-.3.4zm-.5 1.2c0-.1.1-.2.1-.3 0 .1-.1.2-.1.3zm-.2.9c0-.1.1-.2.1-.4 0 .2-.1.3-.1.4zm0 .9v-.2c0 .1 0 .1-.1.2h.1z"/>
                </svg>
              </div>
              <span className="text-sm">Xiaohongshu</span>
            </button>
            
            <button 
              className="flex flex-col items-center"
              onClick={() => handleShareToSocial(t("common.more"))}
            >
              <div className="bg-[#3B5998] text-white w-12 h-12 rounded-full flex items-center justify-center mb-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-sm">{t("common.more")}</span>
            </button>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            {t("social.copyLink")}
          </p>
          
          <div className="flex">
            <Input
              type="text"
              value={shareLink}
              readOnly
              className="flex-grow border rounded-l bg-white text-gray-700 text-sm"
            />
            <Button 
              className="bg-secondary text-white rounded-l-none"
              onClick={handleCopyLink}
            >
              {t("common.copy")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialShare;
