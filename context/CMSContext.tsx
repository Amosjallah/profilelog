'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import {
  DEFAULT_CONTACT_ADDRESS,
  DEFAULT_CONTACT_MAP_LINK,
  DEFAULT_CONTACT_PHONE,
  applyCanonicalContact,
} from '@/lib/contact';
import {
  DEFAULT_CONTACT_EMAIL,
  DEFAULT_SITE_DESCRIPTION,
  DEFAULT_SITE_LOGO_PATH,
  DEFAULT_SITE_NAME,
  DEFAULT_SITE_TAGLINE,
  DEFAULT_BRAND_PRIMARY,
  DEFAULT_BRAND_ACCENT,
  DEFAULT_BRAND_HIGHLIGHT,
} from '@/lib/site-config';

// ── Types ──────────────────────────────────────────────────────────
export interface SiteSettings {
    // General
    site_name: string;
    site_tagline: string;
    site_logo: string;
    site_favicon: string;
    contact_email: string;
    contact_phone: string;
    contact_address: string;
    social_facebook: string;
    social_instagram: string;
    social_twitter: string;
    social_tiktok: string;
    social_youtube: string;
    social_snapchat: string;
    social_whatsapp: string;
    currency: string;
    currency_symbol: string;

    // Appearance / Theme
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    /** Second accent — bright highlight (e.g. logo cyan); used for hovers and hero accents */
    highlight_color: string;
    header_bg: string;
    header_text: string;
    footer_bg: string;
    footer_text: string;

    // Hero Section
    hero_headline: string;
    hero_subheadline: string;
    hero_image: string;
    hero_video: string;
    hero_badge_label: string;
    hero_badge_text: string;
    hero_badge_subtext: string;
    hero_primary_btn_text: string;
    hero_primary_btn_link: string;
    hero_secondary_btn_text: string;
    hero_secondary_btn_link: string;
    hero_tag_text: string;
    hero_stat1_title: string;
    hero_stat1_desc: string;
    hero_stat2_title: string;
    hero_stat2_desc: string;
    hero_stat3_title: string;
    hero_stat3_desc: string;

    // Trust Features
    feature1_icon: string;
    feature1_title: string;
    feature1_desc: string;
    feature2_icon: string;
    feature2_title: string;
    feature2_desc: string;
    feature3_icon: string;
    feature3_title: string;
    feature3_desc: string;
    feature4_icon: string;
    feature4_title: string;
    feature4_desc: string;

    // About Page
    about_hero_title: string;
    about_hero_subtitle: string;
    about_story_title: string;
    about_story_content: string;
    about_story_image: string;
    about_founder_name: string;
    about_founder_title: string;
    about_mission1_title: string;
    about_mission1_content: string;
    about_mission2_title: string;
    about_mission2_content: string;
    about_values_title: string;
    about_values_subtitle: string;
    about_cta_title: string;
    about_cta_subtitle: string;

    // Contact Page
    contact_hero_title: string;
    contact_hero_subtitle: string;
    contact_hours: string;
    contact_whatsapp_hours: string;
    contact_map_link: string;
    contact_team_json: string;

    // Header
    header_logo_height: string;
    header_nav_links_json: string;
    header_show_search: string;
    header_show_wishlist: string;
    header_show_cart: string;
    header_show_account: string;

    // Footer
    footer_logo: string;
    footer_logo_height: string;
    footer_newsletter_title: string;
    footer_newsletter_subtitle: string;
    footer_show_newsletter: string;
    footer_col1_title: string;
    footer_col1_links_json: string;
    footer_col2_title: string;
    footer_col2_links_json: string;
    footer_col3_title: string;
    footer_col3_links_json: string;
    footer_copyright_text: string;
    footer_powered_by: string;
    footer_powered_by_link: string;

    // SEO
    seo_title: string;
    seo_description: string;
    seo_keywords: string;
    seo_og_image: string;
    seo_google_analytics: string;

    // Integrations
    integration_resend_api_key: string;
    integration_admin_email: string;
    integration_email_from: string;
    integration_moolre_api_user: string;
    integration_moolre_api_pubkey: string;
    integration_moolre_account_number: string;
    integration_moolre_merchant_email: string;
    integration_moolre_sms_api_key: string;
    integration_recaptcha_site_key: string;
    integration_recaptcha_secret_key: string;
    integration_app_url: string;

    [key: string]: string;
}

export interface CMSContent {
    id: string;
    section: string;
    block_key: string;
    title: string | null;
    subtitle: string | null;
    content: string | null;
    image_url: string | null;
    button_text: string | null;
    button_url: string | null;
    metadata: Record<string, any>;
    is_active: boolean;
}

export interface Banner {
    id: string;
    name: string;
    type: string;
    title: string | null;
    subtitle: string | null;
    image_url: string | null;
    background_color: string;
    text_color: string;
    button_text: string | null;
    button_url: string | null;
    is_active: boolean;
    position: string;
    start_date: string | null;
    end_date: string | null;
}

export interface CMSContextType {
    settings: SiteSettings;
    content: CMSContent[];
    banners: Banner[];
    loading: boolean;
    getContent: (section: string, blockKey: string) => CMSContent | undefined;
    getSetting: (key: string) => string;
    getSettingJSON: <T = any>(key: string, fallback: T) => T;
    getActiveBanners: (position?: string) => Banner[];
    refreshCMS: () => Promise<void>;
}

// ── Defaults ───────────────────────────────────────────────────────
export const defaultSettings: SiteSettings = {
    // General
    site_name: process.env.NEXT_PUBLIC_SITE_NAME || DEFAULT_SITE_NAME,
    site_tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || DEFAULT_SITE_TAGLINE,
    site_logo: DEFAULT_SITE_LOGO_PATH,
    site_favicon: '',
    contact_email: DEFAULT_CONTACT_EMAIL,
    contact_phone: DEFAULT_CONTACT_PHONE,
    contact_address: DEFAULT_CONTACT_ADDRESS,
    social_facebook: '',
    social_instagram: '',
    social_twitter: '',
    social_tiktok: '',
    social_youtube: '',
    social_snapchat: '',
    social_whatsapp: DEFAULT_CONTACT_PHONE,
    currency: 'GHS',
    currency_symbol: 'GH₵',

    // Appearance — logo-led palette (Admin → Appearance overrides on the client)
    primary_color: DEFAULT_BRAND_PRIMARY,
    secondary_color: '#FFFFFF',
    accent_color: DEFAULT_BRAND_ACCENT,
    highlight_color: DEFAULT_BRAND_HIGHLIGHT,
    header_bg: '#FFFFFF',
    header_text: DEFAULT_BRAND_PRIMARY,
    footer_bg: DEFAULT_BRAND_PRIMARY,
    footer_text: '#FFFFFF',

    // Hero
    hero_headline: 'Your No.1 Stop for Office & Stationery',
    hero_subheadline:
      'Quality stationery, office equipment, money-handling machines, consumables, and expert maintenance — serving Tema, Accra, and beyond.',
    hero_image: '/hero.jpg',
    hero_video: '/hero-video.mp4',
    hero_badge_label: 'Why us',
    hero_badge_text: '8+ Years',
    hero_badge_subtext: 'Trusted office solutions',
    hero_primary_btn_text: 'Shop now',
    hero_primary_btn_link: '/shop',
    hero_secondary_btn_text: 'Our story',
    hero_secondary_btn_link: '/about',
    hero_tag_text: 'Quality is simple',
    hero_stat1_title: 'Experience',
    hero_stat1_desc: '8+ years in stationery & office solutions',
    hero_stat2_title: 'Locations',
    hero_stat2_desc: 'Tema & Accra, Ghana',
    hero_stat3_title: 'One-stop shop',
    hero_stat3_desc: 'Sales, equipment & technical support',

    // Trust Features
    feature1_icon: 'ri-award-line',
    feature1_title: '8+ Years Experience',
    feature1_desc: 'Serving organizations, schools, offices, and individuals across Ghana.',
    feature2_icon: 'ri-shield-check-line',
    feature2_title: 'Trusted Quality',
    feature2_desc: 'Stationery, equipment, and consumables selected for reliability.',
    feature3_icon: 'ri-price-tag-3-line',
    feature3_title: 'Affordable Pricing',
    feature3_desc: 'Fair value on everything from paper and pens to printers and POS.',
    feature4_icon: 'ri-customer-service-2-line',
    feature4_title: 'Professional Support',
    feature4_desc: 'Maintenance, repairs, and technical services from our expert team.',

    // About
    about_hero_title: 'About Us',
    about_hero_subtitle:
      'An emerging stationery and office solutions company in Tema and Accra — quality, affordability, and reliability for every workspace.',
    about_story_title: 'Profile Logistics',
    about_story_content: '',
    about_story_image: '/about.jpg',
    about_founder_name: 'Profile Logistics',
    about_founder_title: 'The Stationery Clinic',
    about_mission1_title: 'Our commitment',
    about_mission1_content:
      'We are committed to delivering quality, affordability, and reliability to meet all your office and stationery needs.',
    about_mission2_title: 'What we do',
    about_mission2_content:
      'Stationery and printing papers, office equipment, money-handling machines, consumables, maintenance services, and business support — for organizations, schools, offices, and individuals.',
    about_values_title: 'Why choose us',
    about_values_subtitle: 'Six reasons teams across Ghana trust Profile Logistics.',
    about_cta_title: 'Ready to stock your office?',
    about_cta_subtitle: 'Browse the shop or get in touch for bulk quotes and service visits.',

    // Contact
    contact_hero_title: 'Get in touch',
    contact_hero_subtitle:
      'Visit us in Tema or Accra, call, email, or message us — we respond fast.',
    contact_hours: 'Mon–Sat · 9am–6pm',
    contact_whatsapp_hours: 'WhatsApp available during business hours',
    contact_map_link: DEFAULT_CONTACT_MAP_LINK,
    contact_team_json: '[]',

    // Header
    header_logo_height: '48',
    header_nav_links_json: JSON.stringify([
        { label: 'Shop', href: '/shop' },
        { label: 'Categories', href: '/categories' },
        { label: 'Bulk purchase', href: '/bulk-purchase' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' }
    ]),
    header_show_search: 'true',
    header_show_wishlist: 'true',
    header_show_cart: 'true',
    header_show_account: 'true',

    // Footer
    footer_logo: '',
    footer_logo_height: '52',
    footer_newsletter_title: 'Join Our Community',
    footer_newsletter_subtitle: 'Get exclusive access to new arrivals, secret sales, and more.',
    footer_show_newsletter: 'true',
    footer_col1_title: 'Shop',
    footer_col1_links_json: JSON.stringify([
        { label: 'All Products', href: '/shop' },
        { label: 'Categories', href: '/categories' },
        { label: 'New Arrivals', href: '/shop?sort=newest' },
        { label: 'Best Sellers', href: '/shop?sort=bestsellers' }
    ]),
    footer_col2_title: 'Customer Care',
    footer_col2_links_json: JSON.stringify([
        { label: 'Contact Us', href: '/contact' },
        { label: 'Bulk purchase', href: '/bulk-purchase' },
        { label: 'Track My Order', href: '/account?tab=orders' },
        { label: 'Shipping Info', href: '/shipping' },
        { label: 'Returns Policy', href: '/returns' },
        { label: 'Refund Policy', href: '/refund-policy' }
    ]),
    footer_col3_title: 'Company',
    footer_col3_links_json: JSON.stringify([
        { label: 'Our Story', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' }
    ]),
    footer_copyright_text: '',
    footer_powered_by: '',
    footer_powered_by_link: '',

    // SEO
    seo_title: '',
    seo_description: DEFAULT_SITE_DESCRIPTION,
    seo_keywords: '',
    seo_og_image: '/og-image.png',
    seo_google_analytics: '',

    // Integrations
    integration_resend_api_key: '',
    integration_admin_email: '',
    integration_email_from: '',
    integration_moolre_api_user: '',
    integration_moolre_api_pubkey: '',
    integration_moolre_account_number: '',
    integration_moolre_merchant_email: '',
    integration_moolre_sms_api_key: '',
    integration_recaptcha_site_key: '',
    integration_recaptcha_secret_key: '',
    integration_app_url: '',
};

const CMSContext = createContext<CMSContextType>({
    settings: defaultSettings,
    content: [],
    banners: [],
    loading: true,
    getContent: () => undefined,
    getSetting: () => '',
    getSettingJSON: (_key, fallback) => fallback,
    getActiveBanners: () => [],
    refreshCMS: async () => { },
});

// ── Provider ───────────────────────────────────────────────────────
export function CMSProvider({ children }: { children: ReactNode }) {
    const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
    const [content, setContent] = useState<CMSContent[]>([]);
    const [banners, setBanners] = useState<Banner[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCMSData = useCallback(async () => {
        try {
            // Fetch store_settings
            const { data: settingsData, error: settingsError } = await supabase
                .from('store_settings')
                .select('key, value');

            if (!settingsError && settingsData) {
                const merged = { ...defaultSettings };
                settingsData.forEach((row: any) => {
                    if (row.key && row.value !== null && row.value !== undefined) {
                        // value is jsonb, could be a string or object
                        merged[row.key] = typeof row.value === 'string' ? row.value : JSON.stringify(row.value);
                    }
                });
                applyCanonicalContact(merged as unknown as Record<string, string>); // ensure contact defaults exist
                setSettings(merged);
            }

            // Fetch CMS content blocks
            const { data: contentData, error: contentError } = await supabase
                .from('cms_content')
                .select('*')
                .eq('is_active', true);

            if (!contentError && contentData) {
                setContent(contentData);
            }

            // Fetch banners
            const { data: bannersData, error: bannersError } = await supabase
                .from('banners')
                .select('*')
                .eq('is_active', true)
                .order('sort_order');

            if (!bannersError && bannersData) {
                setBanners(bannersData);
            }
        } catch (err) {
            console.warn('CMSProvider: Failed to fetch CMS data', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCMSData();
    }, [fetchCMSData]);

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const root = document.documentElement;
        const p = settings.primary_color?.trim() || DEFAULT_BRAND_PRIMARY;
        const a = settings.accent_color?.trim() || DEFAULT_BRAND_ACCENT;
        const h = settings.highlight_color?.trim() || DEFAULT_BRAND_HIGHLIGHT;
        root.style.setProperty('--color-primary', p);
        root.style.setProperty('--color-accent', a);
        root.style.setProperty('--color-cyan', h);
    }, [settings.primary_color, settings.accent_color, settings.highlight_color]);

    const getContent = (section: string, blockKey: string): CMSContent | undefined => {
        return content.find(c => c.section === section && c.block_key === blockKey);
    };

    const getSetting = (key: string): string => {
        return settings[key] || defaultSettings[key] || '';
    };

    const getSettingJSON = <T = any,>(key: string, fallback: T): T => {
        const raw = settings[key];
        if (!raw) return fallback;
        try {
            return JSON.parse(raw) as T;
        } catch {
            return fallback;
        }
    };

    const getActiveBanners = (position?: string): Banner[] => {
        const now = new Date();
        return banners.filter(b => {
            if (position && b.position !== position) return false;
            if (b.start_date && new Date(b.start_date) > now) return false;
            if (b.end_date && new Date(b.end_date) < now) return false;
            return b.is_active;
        });
    };

    return (
        <CMSContext.Provider
            value={{
                settings,
                content,
                banners,
                loading,
                getContent,
                getSetting,
                getSettingJSON,
                getActiveBanners,
                refreshCMS: fetchCMSData,
            }}
        >
            {children}
        </CMSContext.Provider>
    );
}

export function useCMS() {
    const context = useContext(CMSContext);
    if (!context) {
        throw new Error('useCMS must be used within a CMSProvider');
    }
    return context;
}

export default CMSContext;
