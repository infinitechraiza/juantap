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
  X,
  Eye, EyeOff
} from "lucide-react";

interface MinimalCleanProps {
  social_style?: "default" | "circles" | "fullblock";
  connect_style?: "grid" | "list" | "compact";
  profile_style?:
  | "left-all"
  | "centered-all"
  | "right-all"
  | "left-profile"
  | "right-profile";
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
    coverBackground: string;
    icon: string;
    nameBackground: string;
    border: string;
    background: string;
    title: string;
    description: string;
  };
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
  hide_header?: boolean;
  hide_footer?: boolean;
  description_font?: string;
  description_font_size?: number;
  description_bg?: string;
  profileBorder?: number;
  profile_shape?: "rounded" | "square" | "rectangle";
  profileSize?: number;
  profile_cover?: string;
  profile_image?: string;
  cardHeight?: number;
  cardWidth?: number;
  card_background?: string;
  name?: string;
  description?: string;
  slug?: string;
  layout?: "minimal" | "modern" | "creative" | "professional" | "artistic";
  // ADD THESE CALLBACKS
  onHideHeaderChange?: (value: boolean) => void;
  onHideFooterChange?: (value: boolean) => void;
}

export function MinimalClean({
  social_style = "default",
  connect_style = "grid",
  profile_style = "centered-all",
  colors = {
    primary: "#1f2937",
    secondary: "#6b7280",
    accent: "#3b82f6",
    coverBackground: "#f3f4f6",
    icon: "#3b82f6",
    nameBackground: "#153d7e",
    border: "#7a889f",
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
  hide_header = false,
  hide_footer = false,
  description_font,
  description_font_size,
  description_bg = "#f3f4f6",
  profileBorder = 2,
  profile_shape = "rounded",
  profileSize = 120,
  profile_cover,
  profile_image,
  cardHeight = 318,
  cardWidth = 506,
  card_background,
  name,
  description,
  slug,
  layout = "minimal",
  // ADD THESE
  onHideHeaderChange,
  onHideFooterChange,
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

  const titleFont = title_font || fonts.title;
  const descriptionFont = description_font || fonts.description;
  const titleSize = font_size || fontSizes.title;
  const descriptionSize = description_font_size || fontSizes.description;
  const cardBg = card_background || colors.background;
  
  // CHANGE THESE TO USE PROPS DIRECTLY
  const [showCoverBg, setShowCoverBg] = useState(!hide_header);
  const [showFooterBg, setShowFooterBg] = useState(!hide_footer);

  // SYNC LOCAL STATE WITH PROPS
  useEffect(() => {
    setShowCoverBg(!hide_header);
  }, [hide_header]);

  useEffect(() => {
    setShowFooterBg(!hide_footer);
  }, [hide_footer]);

  const staticProfile = {
    displayName: name || "John Doe",
    location: "Manila, PH",
    handle: slug || "john_doe",
    bio:
      description ||
      "Bio goes here. This is an example bio for the minimal clean template.",
    email: "john.doe@gmail.com",
    socialLinks: [
      {
        id: "instagram",
        platform: "instagram",
        username: "john_doe",
        url: "https://instagram.com/2eub2e",
      },
      {
        id: "facebook",
        platform: "facebook",
        username: "john_doe",
        url: "https://facebook.com/2eub2e",
      },
    ],
  };

  const profileUrl = "https://example.com/john_doe";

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

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (profile_cover) {
      setCoverImage(profile_cover);
    }
    if (profile_image) {
      setProfileImage(profile_image);
    }
  }, [profile_cover, profile_image]);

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
        return "flex flex-col items-start px-6";
      case "centered-all":
        return "flex flex-col items-center px-4";
      case "right-all":
        return "flex flex-col items-end px-6";
      case "left-profile":
        return "flex flex-row items-center gap-4 px-6";
      case "right-profile":
        return "flex flex-row-reverse items-center gap-4 px-6";
      default:
        return "items-center px-4";
    }
  };

  const getWideTextContainerClass = () => {
    switch (profile_style) {
      case "left-all":
      case "right-all":
        return "w-full px-0";
      case "centered-all":
        return "w-full px-2";
      case "left-profile":
      case "right-profile":
        return "w-full px-2";
      default:
        return "w-full px-2";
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

  const getProfileDimensions = () => {
    switch (profile_shape) {
      case "rounded":
        return {
          width: profileSize,
          height: profileSize,
          radius: "rounded-full",
        };

      case "square":
        return {
          width: profileSize,
          height: profileSize,
          radius: "rounded-none",
        };

      case "rectangle":
        return {
          width: profileSize,
          height: Math.round(profileSize * 1.5),
          radius: "rounded-lg",
        };

      default:
        return {
          width: profileSize,
          height: profileSize,
          radius: "rounded-full",
        };
    }
  };

  // HANDLER FOR COVER TOGGLE
  const handleCoverToggle = () => {
    const newValue = !showCoverBg;
    setShowCoverBg(newValue);
    // Notify parent component
    if (onHideHeaderChange) {
      onHideHeaderChange(!newValue); // hide_header is opposite of showCoverBg
    }
  };

  // HANDLER FOR FOOTER TOGGLE
  const handleFooterToggle = () => {
    const newValue = !showFooterBg;
    setShowFooterBg(newValue);
    // Notify parent component
    if (onHideFooterChange) {
      onHideFooterChange(!newValue); // hide_footer is opposite of showFooterBg
    }
  };

  const isHorizontalLayout = profile_style === "left-profile" || profile_style === "right-profile";

  return (
    <div
      className="w-full flex justify-center"
      style={{ backgroundColor: "#f9fafb" }}
    >
      <div
        className="shadow-lg rounded-2xl overflow-hidden flex flex-col"
        style={{
          width: `${cardWidth}px`,
          fontSize: `${descriptionSize}px`,
          fontFamily: `${descriptionFont}, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial`,
          background: colors.background,
          backgroundImage: card_background ? `url(${card_background})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Cover Photo Section */}
        <div
          className="relative w-full h-32 group"
          style={{
            borderBottom: `2px solid ${colors.border}`,
          }}
        >
          {coverImage ? (
            <img
              src={coverImage}
              alt="cover"
              className="w-full h-full object-cover"
            />
          ) : showCoverBg ? (
            <div
              className="w-full h-full"
              style={{
                background: showCoverBg
                  ? colors.coverBackground && colors.accent
                    ? `linear-gradient(135deg, ${colors.coverBackground}, ${colors.accent})`
                    : undefined
                  : "transparent",
              }}
            />
          ) : (
            <div className="w-full h-full bg-transparent" />
          )}

          <div className="absolute top-4 right-4 flex items-center gap-2 z-10 opacity-0 group-hover:opacity-100 transition-all">
            {/* UPDATED EYE TOGGLE */}
            <button
              onClick={handleCoverToggle}
              className="p-2 rounded-lg text-white bg-black/50 hover:bg-black/80"
            >
              {showCoverBg ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>

            {!coverImage ? (
              <button
                onClick={handleCoverClick}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-white bg-black/50 hover:bg-black/80"
              >
                <Edit3 size={14} />
                Edit Cover
              </button>
            ) : (
              <button
                onClick={() => setCoverImage("")}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-white bg-red-500/80 hover:bg-red-600"
              >
                <X size={14} />
                Remove Cover
              </button>
            )}
          </div>

          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            onChange={handleCoverChange}
            className="hidden"
          />
        </div>

        {/* Avatar & Bio */}
        <div
          className={`relative ${getprofile_styleClass()} ${!hide_header ? "mt-2" : "mt-3"}`}
          style={{
            height: `${cardHeight}px`,
          }}
        >
          {/* Profile Image */}
          <div className={`relative ${!hide_header ? "-mt-8" : "-mt-12"}`}>
            {(() => {
              const { width, height, radius } = getProfileDimensions();

              return (
                <div className={`relative ${!hide_header ? "-mt-8" : "-mt-12"}`}>
                  <div
                    className={`${radius} overflow-hidden shadow-lg flex-shrink-0 relative transition-all duration-300`}
                    style={{
                      width: `${width}px`,
                      height: `${height}px`,
                      border: `${profileBorder}px solid`,
                      borderColor: cardBg,
                    }}
                  >
                    <img
                      src={profileImage || "/placeholder-avatar.jpg"}
                      alt="Profile"
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <button
                    onClick={handleImageClick}
                    className="absolute bottom-0 right-0 w-9 h-9 rounded-full flex items-center justify-center shadow-lg border border-gray-200 opacity-90 transition-opacity bg-white"
                    style={{
                      width: Math.max(28, width * 0.22),
                      height: Math.max(28, width * 0.22),
                    }}
                  >
                    <Camera
                      className="text-gray-700"
                      style={{
                        width: Math.max(14, width * 0.12),
                        height: Math.max(14, width * 0.12),
                      }}
                    />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              );
            })()}
          </div>

          {/* Profile Info */}
          {isHorizontalLayout ? (
            <div className="w-full grid grid-cols-1 flex-1">
              <div
                className={`w-full py-2 flex flex-wrap items-center gap-3 text-sm px-2 ${getInfoJustifyClass()}`}
                style={{ backgroundColor: colors.nameBackground }}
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

              <div className={`flex flex-row ${getInfoJustifyClass()} gap-5 my-2`}>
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

              <div className={`flex flex-col justify-center ${getTextAlignClass()}`}>
                <p
                  className="text-sm"
                  style={{
                    color: colors.description,
                    fontFamily: descriptionFont,
                    fontSize: `${descriptionSize}px`,
                    padding: description_bg !== "#f3f4f6" ? "8px" : "0",
                    borderRadius: description_bg !== "#f3f4f6" ? "8px" : "0",
                    backgroundColor: description_bg !== "#f3f4f6" ? description_bg : "transparent",
                  }}
                >
                  {staticProfile.bio}
                </p>
              </div>
            </div>
          ) : (
            <div className={getWideTextContainerClass()}>
              <h1
                className={`mt-4 px-2 py-2 text-2xl font-bold ${getTextAlignClass()}`}
                style={{
                  fontFamily: `${titleFont}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
                  color: colors.title,
                  backgroundColor: colors.nameBackground,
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
                  backgroundColor: description_bg !== "#f3f4f6" ? description_bg : "transparent",
                }}
              >
                {staticProfile.bio}
              </p>
            </div>
          )}
        </div>

        <div
          className="border-t mx-5 mt-5"
          style={{
            borderColor: colors.border,
          }}
        ></div>

        {/* Contact */}
        <div className="p-6 space-y-2">
          <h2
            className="text-md font-bold uppercase"
            style={{
              color: colors.title,
              fontFamily: titleFont,
              fontSize: `${titleSize}px`,
            }}
          >
            Contact
          </h2>
          <div
            className="flex justify-between items-center rounded-lg p-3 text-sm"
            style={{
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
              onClick={() => navigator.clipboard.writeText(staticProfile.email)}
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
              color: colors?.title,
              fontFamily: titleFont,
              fontSize: `${titleSize}px`,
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
        
          <div
            className={`relative flex justify-around border-t p-4 ${!hide_footer}`}
            style={{
              background: showFooterBg
                ? colors.coverBackground && colors.accent
                  ? `linear-gradient(135deg, ${colors.coverBackground}, ${colors.accent})`
                  : undefined
                : "transparent",
              borderColor: `${colors.primary}20`,
              fontFamily: descriptionFont,
            }}
          >
            {/* UPDATED FOOTER TOGGLE */}
            <button
              onClick={handleFooterToggle}
              className="absolute top-2 right-2 p-2 rounded-lg bg-transparent text-white hover:bg-black/80 group"
            >
              {showFooterBg ? (
                <Eye size={16} className="text-transparent group-hover:text-white transition-colors duration-200" />
              ) : (
                <EyeOff size={16} className="text-white transition-colors duration-200" />
              )}
            </button>

            <button
              onClick={() => setIsQRModalOpen(true)}
              className="flex flex-col items-center text-sm hover:opacity-70"
              style={{ color: colors.title }}
            >
              <QrCode className="w-5 h-5 mb-1" style={{ color: colors.icon }} />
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
      </div>
    </div>
  );
}