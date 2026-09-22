import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Twitter, 
  MessageCircle, 
  Mail, 
  Phone, 
  Globe,
  Send,
  Github
} from 'lucide-react';

interface SocialButtonProps {
  platform: string;
  url: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

// Custom SVG Icons for platforms not available in Lucide or needing exact official mark
const FiverrIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="18.5" cy="5.5" r="2.2" />
    <path d="M12.8 5.5h-3.2c-2.4 0-4 1.6-4 4v2.5H3v3.5h2.6V22h4.2v-6.5h3.4v-3.5H9.8V9.8c0-.7.5-1.2 1.2-1.2h1.8V5.5z" />
    <path d="M18.8 12.3c-.6-.4-1.3-.6-2.1-.6-1.9 0-3.3 1.4-3.3 3.3 0 1.9 1.4 3.3 3.3 3.3.8 0 1.5-.2 2.1-.6v-1.6c-.5.3-1 .5-1.5.5-1 0-1.7-.7-1.7-1.6s.7-1.6 1.7-1.6c.5 0 1 .2 1.5.5v-1.6z" />
  </svg>
);

const UpworkIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.229l.228-1.076l.008-.042c.396-2.187 1.634-3.24 3.257-3.24c1.605 0 2.605 1.137 2.605 2.769c0 1.632-1.001 2.818-3.024 2.818m.05-9.61c-3.708 0-6.105 2.502-6.666 6.071l-.146.938c-.802-1.22-1.429-2.73-1.874-4.526H5.807v7.262c0 1.839-.993 2.898-2.58 2.898c-1.586 0-2.58-1.059-2.58-2.898V5.992H0v7.262c0 3.738 2.39 5.86 5.626 5.86c3.237 0 5.627-2.122 5.627-5.86v-1.761c.451 1.493 1.157 2.814 2.073 3.896l-1.666 7.78h4.22l1.196-5.589c.813.473 1.734.747 2.72.747c3.957 0 6.643-2.909 6.643-7.054c0-4.145-2.686-7.054-6.643-7.054" />
  </svg>
);

const TikTokIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.87-4.46V8.71a8.28 8.28 0 0 0 4.9 1.58V6.85a4.83 4.83 0 0 1-1-.16z"/>
  </svg>
);

const PinterestIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
  </svg>
);

const BehanceIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.23 0-5.259-2.366-5.259-5.474 0-3.328 2.213-5.526 5.37-5.526 3.176 0 4.889 2.069 4.889 5.247 0 .425-.042.85-.098 1.246h-7.791c.076 1.439.99 2.337 2.502 2.337 1.157 0 1.94-.492 2.327-1.121l2.786.291zm-7.447-4.224h4.747c-.074-1.258-.813-2.028-2.274-2.028-1.398 0-2.28.77-2.473 2.028zm-11.279 7.224h-5v-14h5.688c3.159 0 4.812 1.456 4.812 3.655 0 1.233-.612 2.283-1.637 2.868 1.41.56 2.137 1.761 2.137 3.351 0 2.56-1.996 4.126-6 4.126zm-2.021-8.152h2.247c1.341 0 2.023-.523 2.023-1.571 0-1.028-.682-1.547-2.023-1.547h-2.247v3.118zm0 5.422h2.464c1.472 0 2.223-.623 2.223-1.782 0-1.144-.751-1.762-2.223-1.762h-2.464v3.544z"/>
  </svg>
);

const DiscordIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

export const getSocialIcon = (platform: string, size: number = 18) => {
  const p = platform.toLowerCase();

  // Fiverr
  if (p.includes('fiverr')) {
    return <FiverrIcon size={size} />;
  }

  // Upwork
  if (p.includes('upwork')) {
    return <UpworkIcon size={size} />;
  }

  // Facebook
  if (p.includes('facebook') || p.includes('fb')) {
    return <Facebook size={size} />;
  }

  // Instagram
  if (p.includes('instagram') || p.includes('insta')) {
    return <Instagram size={size} />;
  }

  // LinkedIn
  if (p.includes('linkedin')) {
    return <Linkedin size={size} />;
  }

  // YouTube
  if (p.includes('youtube') || p.includes('yt')) {
    return <Youtube size={size} />;
  }

  // Twitter / X
  if (p.includes('twitter') || p.includes(' x') || p === 'x') {
    return <Twitter size={size} />;
  }

  // WhatsApp
  if (p.includes('whatsapp') || p.includes('wa') || p.includes('chat')) {
    return <MessageCircle size={size} />;
  }

  // Telegram
  if (p.includes('telegram') || p.includes('tg')) {
    return <Send size={size} />;
  }

  // TikTok
  if (p.includes('tiktok')) {
    return <TikTokIcon size={size} />;
  }

  // Pinterest
  if (p.includes('pinterest') || p.includes('pin')) {
    return <PinterestIcon size={size} />;
  }

  // Behance
  if (p.includes('behance')) {
    return <BehanceIcon size={size} />;
  }

  // GitHub
  if (p.includes('github') || p.includes('git')) {
    return <Github size={size} />;
  }

  // Discord
  if (p.includes('discord')) {
    return <DiscordIcon size={size} />;
  }

  // Email
  if (p.includes('email') || p.includes('mail')) {
    return <Mail size={size} />;
  }

  // Phone
  if (p.includes('phone') || p.includes('call')) {
    return <Phone size={size} />;
  }

  return <Globe size={size} />;
};

export const SocialButton: React.FC<SocialButtonProps> = ({
  platform,
  url,
  variant = 'light',
  size = 'md',
  showLabel = false
}) => {
  const href = url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('https://wa.me')
    ? url 
    : `https://${url}`;

  const iconSize = size === 'sm' ? 15 : size === 'lg' ? 22 : 18;
  const containerSize = size === 'sm' 
    ? 'w-9 h-9' 
    : size === 'lg' 
      ? 'w-12 h-12' 
      : 'w-10 h-10 sm:w-11 sm:h-11';

  // Minimalist Black & White styling matching Screenshot 2 & 5
  const variantStyles = variant === 'dark'
    ? 'bg-slate-800/90 text-slate-300 hover:bg-white hover:text-slate-900 border-slate-700/80 hover:border-white shadow-xs'
    : 'bg-slate-100/90 text-slate-700 hover:bg-slate-900 hover:text-white border-slate-200/90 hover:border-slate-900 shadow-2xs';

  return (
    <a
      href={href}
      target={url.startsWith('mailto:') || url.startsWith('tel:') ? undefined : '_blank'}
      rel={url.startsWith('mailto:') || url.startsWith('tel:') ? undefined : 'noreferrer'}
      title={platform}
      className={`inline-flex items-center justify-center rounded-full border transition-all duration-200 group active:scale-95 ${containerSize} ${variantStyles}`}
    >
      <span className="transition-transform duration-200 group-hover:scale-110">
        {getSocialIcon(platform, iconSize)}
      </span>
      {showLabel && (
        <span className="ml-2 font-medium text-xs sm:text-sm">{platform}</span>
      )}
    </a>
  );
};

