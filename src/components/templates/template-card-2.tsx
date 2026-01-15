"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  MapPin, AtSign,
  Globe,
  Copy,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Music,
  QrCode,
  Share2,
  Download,
  Phone,
  User,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";
import { Template } from "@/types/template";
import { title } from "process";

interface SocialLink {
  id: string;
  platform: string;
  username: string;
  url: string;
  is_visible?: boolean | number;
}

interface UserData {
  id: number;
  name: string;
  username: string;
  email: string;
  avatar_url: string;
  profile?: {
    avatar?: string;
    bio?: string;
    phone?: string;
    website?: string;
    location?: string;
    socialLinks?: SocialLink[];
  };
}

interface TemplateCardProps {
  template: Template;
  user: UserData | null;
  slug: string;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  user,
  slug,
}) => {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const profileUrl = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/${user?.username || ""
    }`;


  const socialIconMap = {
    facebook: <Facebook size={16} />,
    instagram: <Instagram size={16} />,
    twitter: <Twitter size={16} />,
    linkedin: <Linkedin size={16} />,
    github: <Github size={16} />,
    youtube: <Youtube size={16} />,
    tiktok: <Music size={16} />,
  };

  const author = user
    ? {
      displayName: user.name,
      username: user.username,
      avatar: user.profile?.avatar || user.avatar_url || null,
      email: user.email ?? null,
      phone: user.profile?.phone ?? null,
      website: user.profile?.website ?? null,
      location: user.profile?.location ?? null,
      bio: user.profile?.bio ?? null,
      socialLinks: user.profile?.socialLinks ?? [],
    }
    : {
      displayName: "Anonymous",
      username: "Anonymous",
      avatar: null,
      email: null,
      phone: null,
      website: null,
      location: null,
      bio: null,
      socialLinks: [],
    };

  const getSocialLinkClass = () => {
    switch (template?.social_style) {
      case "circles":
        return "flex items-center justify-center w-10 h-10 rounded-full hover:opacity-80 transition";
      case "fullblock":
        return "flex items-center gap-3 rounded-lg p-4 text-sm hover:opacity-80 transition w-full";
      default:
        return "flex items-center gap-2 rounded-lg p-2 text-sm hover:opacity-80 transition";
    }
  };

  const getConnectGridClass = () => {
    switch (template?.connect_style) {
      case "list":
        return "flex flex-col gap-2";
      case "compact":
        return "flex flex-wrap gap-2";
      default:
        return "grid grid-cols-2 gap-3";
    }
  };

  const getprofile_styleClass = () => {
    switch (template?.profile_style) {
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
    switch (template?.profile_style) {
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
    switch (template?.profile_style) {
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
    switch (template?.profile_shape) {
      case "square":
        return "rounded-none";
      case "rounded":
        return "rounded-full";
      default:
        return "rounded-none";
    }
  };

  const isHorizontalLayout =
    template?.profile_style === "left-profile" ||
    template?.profile_style === "right-profile";

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: template?.name ?? "My Profile",
          text: template?.description ?? "",
          url: profileUrl,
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

  return (
    <div
      className="w-full flex justify-center p-6"
      style={{ backgroundColor: "transparent" }}
    >
      <div
        className="shadow-lg rounded-2xl overflow-hidden flex flex-col"
        style={{
          width: `${template?.card_width || 400}px`,
          backgroundColor: template?.colors?.background || "#ffffff",
          fontSize: `${template?.description_font_size || 14}px`,
          fontFamily: `${template?.description_font || "system-ui"}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
        }}
      >
        {/* Banner */}
        {template?.colors?.coverBackground ? (
          <div
            className="relative w-full h-32 group"
            style={{
              borderBottomColor: template?.colors?.primary || "#e5e7eb",
              border: "2px solid",
            }}
          >
            <img
              src={author.avatar || "/placeholder-avatar.jpg"}
              alt={author.displayName}
              className="w-full h-full object-cover"
              onError={() => setAvatarError(true)}
              style={{
                width: `${template?.card_width || 400}px`,
                border: `${template?.profile_border || 0}px solid ${template?.colors?.primary || "#ffffff"}`,
              }}
            />
          </div>
        ) : (
          <div
            className="relative w-full h-32"
            style={{
              background: template?.colors?.coverBackground || `linear-gradient(135deg, ${template?.colors?.secondary}, ${template?.colors?.primary})`,
            }}
          ></div>
        )}

        {/* Avatar & Bio */}
        <div
          className={`relative ${getprofile_styleClass()} ${!template?.hide_header ? "mt-2" : "mt-3"
            } px-6`}
          style={{
            minHeight: `${template?.card_height || 200}px`,
          }}
        >
          {/* Profile Image */}
          <div className={`relative ${!template?.hide_header ? "-mt-8" : "-mt-12"}`}>
            <div
              className={`${getProfileShapeClass()} overflow-hidden shadow-lg flex-shrink-0`}
              style={{
                width: `${template?.profile_size || 80}px`,
                height: `${template?.profile_size || 80}px`,
                border: `${template?.profile_border || 4}px solid`,
                borderColor: template?.colors?.background || "#ffffff",
              }}
            >
              <img
                src={author.avatar || "/placeholder-avatar.jpg"}
                alt="Profile"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Profile Info */}
          {isHorizontalLayout ? (
            <div className="grid grid-cols-1 flex-1">
              <div className={`w-full h-full flex flex-wrap items-center gap-3 text-sm  ${getInfoJustifyClass()}`}
                style={{
                  backgroundColor: `${template?.colors?.nameBackground}`
                }}>
                <h1
                  className="text-2xl font-bold"
                  style={{
                    fontFamily: `${template?.title_font}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
                    color: `${template?.colors?.nameBackground}` || "#ffffff",
                    fontSize: `${template?.font_size}px`,
                  }}
                >
                  {author.displayName}
                </h1>
              </div>

              {/* Column 2: Location & Handle */}
              <div className={`flex flex-row ${getInfoJustifyClass()} gap-5 my-2`}>
                <div className="flex items-center gap-2">
                  <MapPin size={15} style={{ color: template?.colors?.icon || "#6b7280" }} />
                  <span
                    className="opacity-70 font-bold text-sm"
                    style={{
                      color: template?.colors?.description || "#4b5563",
                      fontFamily: template?.description_font || "system-ui",
                      fontSize: `${template?.description_font_size || 14}px`,
                    }}
                  >
                    {author.location || "example_location"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AtSign size={15} style={{ color: template?.colors?.icon || "#6b7280" }} />
                  <span
                    className="opacity-70 font-bold text-sm"
                    style={{
                      color: template?.colors?.description || "#4b5563",
                      fontFamily: template?.description_font || "system-ui",
                      fontSize: `${template?.description_font_size || 14}px`,
                    }}
                  >
                    {author.username || "example_username"}
                  </span>
                </div>
              </div>

              {/* Column 3: Bio */}
              <div className={`flex flex-col justify-center ${getTextAlignClass()}`}>
                <p
                  className="text-sm"
                  style={{
                    color: template?.colors?.description || "#4b5563",
                    fontFamily: template?.description_font || "system-ui",
                    fontSize: `${template?.description_font_size || 14}px`,
                    padding: template?.description_bg && template?.description_bg !== "#f3f4f6" ? "8px" : "0",
                    borderRadius: template?.description_bg && template?.description_bg !== "#f3f4f6" ? "8px" : "0",
                    backgroundColor: template?.description_bg && template?.description_bg !== "#f3f4f6" ? template?.description_bg : "transparent",
                  }}
                >
                  {author.bio || "This is a sample bio text that describes the profile."}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <h1
                className={`mt-4 text-2xl font-bold ${getTextAlignClass()}`}
                style={{
                  fontFamily: `${template?.title_font || "system-ui"}, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
                  color: `${template?.colors?.nameBackground || "#ffffff"}`,
                  fontSize: `${template?.font_size || 24}px`,
                }}
              >
                {author.displayName}
              </h1>
              <div
                className={`flex flex-wrap items-center gap-3 text-sm my-2 ${getInfoJustifyClass()}`}
                style={{
                  fontFamily: template?.description_font || "system-ui",
                  fontSize: `${template?.description_font_size || 14}px`,
                }}
              >
                <MapPin size={15} style={{ color: template?.colors?.icon || "#ffffff" }} />
                <span
                  className="opacity-70 font-bold"
                  style={{ color: template?.colors?.description || "#ffffff" }}
                >
                  {author.location || "Sample Location"}
                </span>

                <AtSign size={15} style={{ color: template?.colors?.icon || "#ffffff" }} />
                <span
                  className="opacity-70 font-bold"
                  style={{ color: template?.colors?.description || "#ffffff" }}
                >
                  {author.username}
                </span>
              </div>
              <p
                className={`text-sm mt-1 ${getTextAlignClass()}`}
                style={{
                  color: template?.colors?.description || "#ffffff",
                  fontFamily: template?.description_font || "system-ui",
                  fontSize: `${template?.description_font_size || 14}px`,
                  padding: template?.description_bg && template?.description_bg !== "#ffffff" ? "8px" : "0",
                  borderRadius: template?.description_bg && template?.description_bg !== "#ffffff" ? "8px" : "0",
                  backgroundColor: template?.description_bg && template?.description_bg !== "#ffffff" ? template?.description_bg : "transparent",
                }}
              >
                {author.bio || "This is a sample bio text that describes the profile."}
              </p>
            </div>
          )}
        </div>

        <div
          className="border-t mx-5 mt-5"
          style={{
            borderColor: `${template?.colors?.primary || "#ffffff"}20`,
          }}
        ></div>

        {/* Contact */}
        {(author.email || author.phone || author.website || author.location) && (
          <div className="p-6 space-y-4">
            <h2
              className="text-sm font-semibold uppercase"
              style={{
                color: template?.colors?.title || "#ffffff",
                fontFamily: template?.title_font || "system-ui",
              }}
            >
              Contact
            </h2>

            {/* Email */}
            {author.email && (
              <div
                className="flex justify-between items-center rounded-lg p-3 text-sm"
                style={{
                  backgroundColor: `${template?.colors?.primary || "#ffffff"}10`,
                  fontFamily: template?.description_font || "system-ui",
                }}
              >
                <div
                  className="flex items-center gap-2"
                  style={{ color: template?.colors?.title || "#ffffff" }}
                >
                  <Mail size={16} style={{ color: template?.colors?.icon || "#ffffff" }} />
                  {author.email}
                </div>
                <button
                  className="hover:opacity-70"
                  style={{ color: template?.colors?.icon || "#ffffff" }}
                  onClick={() => navigator.clipboard.writeText(author.email)}
                >
                  <Copy size={16} />
                </button>
              </div>
            )}

            {/* Phone */}
            {author.phone && (
              <div
                className="flex items-center gap-2 rounded-lg p-3 text-sm"
                style={{
                  backgroundColor: `${template?.colors?.primary || "#ffffff"}10`,
                  color: template?.colors?.title || "#ffffff",
                  fontFamily: template?.description_font || "system-ui",
                }}
              >
                <Phone size={16} style={{ color: template?.colors?.accent || "#ffffff" }} />
                {author.phone}
              </div>
            )}

            {/* Website */}
            {author.website && (
              <a
                href={author.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg p-3 text-sm hover:opacity-80 transition"
                style={{
                  backgroundColor: `${template?.colors?.primary || "#ffffff"}10`,
                  color: template?.colors?.title || "#1f2937",
                  fontFamily: template?.description_font || "system-ui",
                }}
              >
                <Globe size={16} style={{ color: template?.colors?.accent || "#8b5cf6" }} />
                {author.website}
              </a>
            )}

            {/* Location */}
            {author.location && (
              <div
                className="flex items-center gap-2 rounded-lg p-3 text-sm"
                style={{
                  backgroundColor: `${template?.colors?.primary || "#ffffff"}10`,
                  color: template?.colors?.title || "#1f2937",
                  fontFamily: template?.description_font || "system-ui",
                }}
              >
                <MapPin size={16} style={{ color: template?.colors?.accent || "#ffffff" }} />
                {author.location}
              </div>
            )}
          </div>
        )}

        {/* Social Links */}
        {author.socialLinks?.length > 0 && (
          <div className="px-6 pb-6">
            <h2
              className="text-sm font-semibold uppercase mb-3 w-auto"
              style={{
                color: template?.colors?.title || "#ffffff",
                fontFamily: template?.title_font || "system-ui",
              }}
            >
              Connect with me
            </h2>
            <div className={getConnectGridClass()}>
              {author.socialLinks.map((link) => {
                const platformKey = link.platform?.toLowerCase();
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={getSocialLinkClass()}
                    style={{
                      backgroundColor: `${template?.colors?.accent || "#8b5cf6"}15`,
                      color: template?.colors?.title || "#1f2937",
                      fontFamily: template?.description_font || "system-ui",
                    }}
                  >
                    <span style={{ color: template?.colors?.icon || "#ffffff" }}>
                      <Globe size={14} />
                    </span>
                    <span
                      className={`text-xs ${template?.social_style === "circles" ? "hidden" : "inline-block"
                        }`}
                      style={{ color: template?.colors?.description || "#ffffff" }}
                    >
                      {link.username}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div
          className="flex justify-around border-t p-4"
          style={{
            background: template?.colors?.coverBackground || `linear-gradient(135deg, ${template?.colors?.secondary}, ${template?.colors?.primary})`,
            borderColor: `${template?.colors?.primary || "#e5e7eb"}20`,
            fontFamily: template?.description_font || "system-ui",
          }}
        >
          <button
            onClick={() => setIsQRModalOpen(true)}
            className="flex flex-col items-center text-sm hover:opacity-70"
            style={{ color: template?.colors?.title || "#1f2937" }}
          >
            <QrCode className="w-5 h-5 mb-1" style={{ color: template?.colors?.icon || "#6b7280" }} />
            QR Code
          </button>

          <button
            onClick={handleShare}
            className="flex flex-col items-center text-sm hover:opacity-70"
            style={{ color: template?.colors?.title || "#1f2937" }}
          >
            <Share2 className="w-5 h-5 mb-1" style={{ color: template?.colors?.icon || "#6b7280" }} />
            Share
          </button>
        </div>
      </div>

      {/* QR Modal */}
      <Dialog open={isQRModalOpen} onOpenChange={setIsQRModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Code for {author.displayName}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4 w-full">
            <div className="w-full flex justify-center">
              <QRCodeSVG value={profileUrl} size={200} className="w-full max-w-[220px] h-auto" />
            </div>
            <div className="w-full p-3 bg-gray-50 rounded-lg text-xs sm:text-sm">
              <p className="text-gray-600 mb-2">Profile URL:</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <code className="text-gray-800 truncate flex-1">{profileUrl}</code>
                <Button variant="ghost" size="sm" onClick={copyUrl} className="self-end sm:self-auto">
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button onClick={() => setIsQRModalOpen(false)} className="flex-1">
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TemplateCard;