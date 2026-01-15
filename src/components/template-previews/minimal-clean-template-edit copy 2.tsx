"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  MapPin,
  Copy,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Music,
  Facebook,
  Globe,
  QrCode,
  Share2,
  Download,
  Camera,
  Edit3,
  AtSign,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

interface MinimalCleanProps {
  // Styling
  social_style?: "default" | "circles" | "fullblock";
  connect_style?: "grid" | "list" | "compact";
  profile_style?:
  | "left-all"
  | "centered-all"
  | "right-all"
  | "left-profile"
  | "right-profile";
  profile_shape?: "circle" | "square" | "rounded";

  // Colors
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
    coverBackground: string;
    icon: string;
    background: string;
    title: string;
    description: string;
  };

  // Typography
  fonts?: {
    title: string;
    description: string;
  };
  fontSizes?: {
    title: number;
    description: number;
  };
  title_font?: string;
  font_size?: number;
  description_font?: string;
  description_font_size?: number;
  description_bg?: string;

  // Profile customization
  profileBorder?: number;
  profileSize?: number;
  profile_cover?: string;
  profile_image?: string;

  // Card dimensions
  cardHeight?: number;
  cardWidth?: number;
  card_background?: string;

  // Layout control
  hide_header?: boolean;
  hide_footer?: boolean;

  // Template data
  name?: string;
  description?: string;
  slug?: string;
  layout?: "minimal" | "modern" | "creative" | "professional" | "artistic";
}


export function MinimalClean({
  social_style = "default",
  connect_style = "grid",
  profile_style = "centered-all",
  profile_shape = "circle",
  colors = {
    primary: "#1f2937",
    secondary: "#6b7280",
    accent: "#3b82f6",
    coverBackground: "#f3f4f6",
    icon: "#3b82f6",
    background: "#ffffff",
    title: "#111827",
    description: "#6b7280",
  },
  fonts = {
    title: "Inter",
    description: "Inter",
  },
  fontSizes = {
    title: 22,
    description: 12,
  },
  title_font,
  font_size,
  description_font,
  description_font_size,
  description_bg = "#f3f4f6",
  profileBorder = 2,
  profileSize = 120,
  profile_cover,
  profile_image,
  cardHeight = 180,
  cardWidth = 512,
  card_background,
  hide_header = false,
  hide_footer = false,
  name,
  description,
  slug,
  layout = "minimal",
}: MinimalCleanProps) {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [profileImage, setProfileImage] = useState(
    profile_image ||
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1BRclz0vIHgGo4jUqoED4QUElLnLwR.png"
  );
  const [coverImage, setCoverImage] = useState(profile_cover || "");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Use provided fonts or fall back to defaults
  const titleFont = title_font || fonts.title;
  const descriptionFont = description_font || fonts.description;
  const titleSize = font_size || fontSizes.title;
  const descriptionSize = description_font_size || fontSizes.description;
  const cardBg = card_background || colors.background;

  // Using data structure from second file
  const staticProfile = {
    displayName: name || "example_displayname",
    location: "Manila PH",
    handle: slug || "@username",
    bio: description || "this is bio example text",
    email: "admin.example@gmail.com",
    socialLinks: [
      {
        id: "instagram",
        platform: "instagram",
        username: "instagram_account",
        url: "https://instagram.com/2eub2e",
      },
      {
        id: "facebook",
        platform: "facebook",
        username: "facebook_account",
        url: "https://facebook.com/2eub2e",
      },
      {
        id: "linkedin",
        platform: "linkedin",
        username: "linkedin_account",
        url: "https://linkedin.com/2eub2e",
      },
      {
        id: "indeed",
        platform: "indeed",
        username: "indeed_account",
        url: "https://indeed.com/2eub2e",
      },
    ],
  };

  const profileUrl = `https://example.com/${staticProfile.displayName}`;

  const socialIconMap: Record<string, React.ReactNode> = {
    facebook: <Facebook size={16} />,
    instagram: <Instagram size={16} />,
    twitter: <Twitter size={16} />,
    linkedin: <Linkedin size={16} />,
    github: <Github size={16} />,
    youtube: <Youtube size={16} />,
    tiktok: <Music size={16} />,
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this out!",
          text: "Here's something interesting for you.",
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      alert("Sharing is not supported on this browser.");
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleCoverClick = () => {
    coverInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getSocialLinkClass = () => {
    switch (social_style) {
      case "circles":
        return "flex items-center justify-center w-10 h-10 rounded-full hover:opacity-80 transition";
      case "fullblock":
        return "flex items-center gap-3 rounded-lg p-4 text-sm hover:opacity-80 transition w-full";
      default:
        return "flex items-center gap-2 rounded-lg p-2 text-sm hover:opacity-80 transition";
    }
  };

  const getConnectGridClass = () => {
    switch (connect_style) {
      case "list":
        return "flex flex-col gap-2";
      case "compact":
        return "flex flex-wrap gap-2";
      default:
        return "grid grid-cols-2 gap-3";
    }
  };

  const getprofile_styleClass = () => {
    switch (profile_style) {
      case "left-all":
        return "flex flex-col items-start";
      case "centered-all":
        return "flex flex-col items-center";
      case "right-all":
        return "flex flex-col items-end";
      case "left-profile":
        return "flex flex-row items-center gap-4";
      case "right-profile":
        return "flex flex-row-reverse items-center gap-4";
      default:
        return "items-center";
    }
  };

  const getTextAlignClass = () => {
    switch (profile_style) {
      case "left-all":
        return "text-left";
      case "right-all":
        return "text-right";
      case "left-profile":
        return "text-left";
      case "right-profile":
        return "text-right";
      default:
        return "text-center";
    }
  };

  const getInfoJustifyClass = () => {
    switch (profile_style) {
      case "left-all":
        return "justify-start";
      case "right-all":
        return "justify-end";
      case "left-profile":
        return "justify-start";
      case "right-profile":
        return "justify-end";
      default:
        return "justify-center";
    }
  };

  const getProfileShapeClass = () => {
    switch (profile_shape) {
      case "square":
        return "rounded-none";
      case "rounded":
        return "rounded-2xl";
      default:
        return "rounded-full";
    }
  };

  const isHorizontalLayout =
    profile_style === "left-profile" || profile_style === "right-profile";

  return (
    <div
      className="w-full flex justify-center"
      style={{ backgroundColor: "#f9fafb" }}
    >
      <div
        className="shadow-lg rounded-2xl overflow-hidden flex flex-col"
        style={{
          width: `${cardWidth}px`,
          backgroundColor: cardBg,
          fontSize: `${descriptionSize}px`,
          fontFamily: `${descriptionFont}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
        }}
      >
        {/* Cover Photo Section */}
        {!hide_header && (
          <div className="relative w-full h-32 group">
            {coverImage ? (
              <img
                src={coverImage}
                alt="cover"
                className="h-full object-cover"
                style={{
                  width: `${cardWidth}px`,
                  borderWidth: `${profileBorder}px solid ${colors.coverBackground}`,
                }}
              />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background:
                    colors.coverBackground && colors.accent
                      ? `linear-gradient(135deg, ${colors.coverBackground}, ${colors.accent})`
                      : colors.primary && colors.secondary
                        ? `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
                        : colors.accent && colors.primary
                          ? `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`
                          : "#f3f4f6",
                }}
              ></div>
            )}
            <div className="absolute inset-0 group">
              <button
                onClick={handleCoverClick}
                className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg text-white bg-black/50 opacity-20 group-hover:opacity-100 transition-all group-hover:bg-black/80 z-10"
              >
                <Edit3 size={14} />
                Edit Cover
              </button>
            </div>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
              className="hidden"
            />
          </div>
        )}

        {/* Avatar & Bio */}
        <div
          className={`relative ${getprofile_styleClass() || profile_style} ${!hide_header ? "mt-2" : "mt-3"
            } px-6`}
          style={{
            height: `${cardHeight}px`,
          }}
        >
          {/* Profile Image */}
          <div className={`relative ${!hide_header ? "-mt-8" : "-mt-12"}`}>
            <div
              className={`${getProfileShapeClass() || profile_shape} overflow-hidden shadow-lg flex-shrink-0`}
              style={{
                width: `${profileSize || 120}px`,
                height: `${profileSize || 120}px`,
                border: `${profileBorder}px solid`,
                borderColor: cardBg,
              }}
            >
              <img
                src={profileImage || "/placeholder-avatar.jpg"}
                alt="Profile"
                className="w-full h-full object-cover "
              />

              <button
                onClick={handleImageClick}
                className="absolute bottom-0 right-0 w-9 h-9 rounded-full flex items-center justify-center shadow-lg border border-gray-200 opacity-90 transition-opacity bg-white"
              >
                <Camera size={18} className="text-gray-400" />
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Profile Info */}
          {isHorizontalLayout ? (
            <div className="grid grid-cols-1 flex-1">
              {/* Column 1: Name */}
              <div
                className={`flex flex-wrap items-center gap-3 text-sm ${getInfoJustifyClass()}`}
              >
                <h1
                  className="text-2xl font-bold"
                  style={{
                    fontFamily: `${titleFont}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
                    color: colors.title,
                    fontSize: `${titleSize}px`,
                  }}
                >
                  {staticProfile.displayName}
                </h1>
              </div>

              {/* Column 2: Location & Handle */}
              <div
                className={`flex flex-row ${getInfoJustifyClass()} gap-5 my-2`}
              >
                <div className="flex items-center gap-2">
                  <MapPin size={15} style={{ color: colors.icon }} />
                  <span
                    className="opacity-70 font-bold text-sm"
                    style={{
                      color: colors.description,
                      fontFamily: descriptionFont,
                      fontSize: `${descriptionSize}px`,
                    }}
                  >
                    {staticProfile.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AtSign size={15} style={{ color: colors.icon }} />
                  <span
                    className="opacity-70 font-bold text-sm"
                    style={{
                      color: colors.description,
                      fontFamily: descriptionFont,
                      fontSize: `${descriptionSize}px`,
                    }}
                  >
                    {staticProfile.handle}
                  </span>
                </div>
              </div>

              {/* Column 3: Bio */}
              <div
                className={`flex flex-col justify-center ${getTextAlignClass()}`}
              >
                <p
                  className="text-sm"
                  style={{
                    color: colors.description,
                    fontFamily: descriptionFont,
                    fontSize: `${descriptionSize}px`,
                    padding: description_bg !== "#f3f4f6" ? "8px" : "0",
                    borderRadius: description_bg !== "#f3f4f6" ? "8px" : "0",
                    backgroundColor:
                      description_bg !== "#f3f4f6"
                        ? description_bg
                        : "transparent",
                  }}
                >
                  {staticProfile.bio}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <h1
                className={`mt-4 text-2xl font-bold ${getTextAlignClass()}`}
                style={{
                  fontFamily: `${titleFont}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
                  color: colors.title,
                  fontSize: `${titleSize}px`,
                }}
              >
                {staticProfile.displayName}
              </h1>
              <div
                className={`flex flex-wrap items-center gap-3 text-sm my-2 ${getInfoJustifyClass()}`}
                style={{
                  color: colors.secondary,
                  fontFamily: descriptionFont,
                  fontSize: `${descriptionSize}px`,
                }}
              >
                <MapPin size={15} style={{ color: colors.icon }} />
                <span
                  className="opacity-70 font-bold"
                  style={{ color: colors.description }}
                >
                  {staticProfile.location}
                </span>

                <AtSign size={15} style={{ color: colors.icon }} />
                <span
                  className="opacity-70 font-bold"
                  style={{ color: colors.description }}
                >
                  {staticProfile.handle}
                </span>
              </div>
              <p
                className={`text-sm mt-1 ${getTextAlignClass()}`}
                style={{
                  color: colors.description,
                  fontFamily: descriptionFont,
                  fontSize: `${descriptionSize}px`,
                  padding: description_bg !== "#f3f4f6" ? "8px" : "0",
                  borderRadius: description_bg !== "#f3f4f6" ? "8px" : "0",
                  backgroundColor:
                    description_bg !== "#f3f4f6"
                      ? description_bg
                      : "transparent",
                }}
              >
                {staticProfile.bio}
              </p>
            </div>
          )}
        </div>

        <div
          className="border-t mx-5 mt-5"
          style={{ borderColor: `${colors.primary}20` }}
        ></div>

        {/* Contact */}
        <div className="p-6 space-y-2">
          <h2
            className="text-md font-bold uppercase"
            style={{
              color: colors.title,
              fontFamily: titleFont,
            }}
          >
            Contact
          </h2>
          <div
            className="flex justify-between items-center rounded-lg p-3 text-sm"
            style={{
              backgroundColor: `${colors.primary}10`,
              fontFamily: descriptionFont,
              fontSize: `${descriptionSize}px`,
            }}
          >
            <div className="flex items-center gap-2">
              <Mail size={16} style={{ color: colors.icon }} />
              <span style={{ color: colors.description }}>
                {staticProfile.email}
              </span>
            </div>
            <button
              className="hover:opacity-70"
              style={{ color: colors.icon }}
              onClick={() =>
                navigator.clipboard.writeText(staticProfile.email)
              }
            >
              <Copy size={16} />
            </button>
          </div>
        </div>

        {/* Social Links */}
        <div className="px-6 pb-6">
          <h2
            className="text-md font-bold uppercase mb-3"
            style={{
              color: colors.title,
              fontFamily: titleFont,
            }}
          >
            Connect with me
          </h2>
          <div className={getConnectGridClass()}>
            {staticProfile.socialLinks.map((link) => {
              const platformKey = link.platform.toLowerCase();
              const icon = socialIconMap[platformKey] || <Globe size={14} />;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={getSocialLinkClass()}
                  style={{
                    backgroundColor: `${colors.accent}15`,
                    fontFamily: descriptionFont,
                    fontSize: `${descriptionSize}px`,
                  }}
                >
                  {social_style === "circles" ? (
                    <span style={{ color: colors.icon }}>{icon}</span>
                  ) : (
                    <>
                      <span style={{ color: colors.icon }}>{icon}</span>
                      {social_style !== "circles" && (
                        <span style={{ color: colors.description }}>
                          {link.username}
                        </span>
                      )}
                    </>
                  )}
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Actions */}
        {!hide_footer && (
          <div
            className="flex justify-around border-t p-4"
            style={{
              background:
                colors.coverBackground && colors.accent
                  ? `linear-gradient(135deg, ${colors.coverBackground}, ${colors.accent})`
                  : colors.primary && colors.secondary,
              borderColor: `${colors.primary}20`,
              fontFamily: descriptionFont,
            }}
          >
            <button
              onClick={() => setIsQRModalOpen(true)}
              className="flex flex-col items-center text-sm hover:opacity-70"
              style={{ color: colors.title }}
            >
              <QrCode
                className="w-5 h-5 mb-1"
                style={{ color: colors.icon }}
              />
              QR Code
            </button>

            <button
              onClick={handleShare}
              className="flex flex-col items-center text-sm hover:opacity-70"
              style={{ color: colors.title }}
            >
              <Share2 className="w-5 h-5 mb-1" style={{ color: colors.icon }} />
              Share
            </button>
          </div>
        )}
      </div>

      {/* QR Modal */}
      <Dialog open={isQRModalOpen} onOpenChange={setIsQRModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Code for {staticProfile.displayName}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4">
            <QRCodeSVG value={profileUrl} size={256} />

            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              {profileUrl}
            </a>
            <div className="w-full p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Profile URL:</p>
              <div className="flex items-center justify-between">
                <code className="text-sm text-gray-800 truncate flex-1 mr-2">
                  {profileUrl}
                </code>

                <Button variant="ghost" size="sm" onClick={copyUrl}>
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>
            <div className="flex gap-2 w-full">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>

              <Button onClick={() => setIsQRModalOpen(false)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}