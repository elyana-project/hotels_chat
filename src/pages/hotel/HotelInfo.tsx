import { useState, useEffect, useRef } from "react";
import { Save, Building2, MapPin, Phone, Mail, Globe, Clock, Image, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { useTranslation } from "react-i18next";
import type { Hotel } from "@/types/hotel";

export default function HotelInfo() {
    const { toast } = useToast();
    const [hotel, setHotel] = useState<Hotel | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasChanges, setHasChanges] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const { t } = useTranslation();

    // Refs for file inputs
    const logoInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        loadHotel();
    }, []);

    const convertFileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
        });
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !hotel) return;

        try {
            const base64 = await convertFileToBase64(file);
            setHotel({ ...hotel, logo: base64 });
            setHasChanges(true);
            toast({ title: t('hotel.info.notifications.logoUploaded'), description: t('hotel.info.notifications.dontForgetSave') });
        } catch (error) {
            toast({ title: t('common.error'), description: t('hotel.info.notifications.imageUploadError'), variant: "destructive" });
        }
    };

    const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || !hotel) return;

        try {
            const newImages: string[] = [];
            for (let i = 0; i < files.length; i++) {
                const base64 = await convertFileToBase64(files[i]);
                newImages.push(base64);
            }
            setHotel({ ...hotel, images: [...(hotel.images || []), ...newImages] });
            setHasChanges(true);
            toast({ title: t('hotel.info.notifications.photosAdded'), description: t('hotel.info.notifications.photosAddedCount', { count: newImages.length }) });
        } catch (error) {
            toast({ title: t('common.error'), description: t('hotel.info.notifications.photosUploadError'), variant: "destructive" });
        }
    };


    const loadHotel = async () => {
        try {
            const data = await api.getHotel();
            setHotel(data);
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('hotel.info.notifications.hotelInfoLoadError'),
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!hotel) return;
        setIsSaving(true);
        try {
            const updated = await api.updateHotel(hotel);
            setHotel(updated);
            setHasChanges(false);
            toast({
                title: t('common.success'),
                description: t('hotel.info.notifications.hotelInfoUpdated'),
            });
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('hotel.info.notifications.saveError'),
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    const updateField = <K extends keyof Hotel>(key: K, value: Hotel[K]) => {
        if (!hotel) return;
        setHotel((prev) => prev ? ({ ...prev, [key]: value }) : null);
        setHasChanges(true);
    };

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>;
    }

    if (!hotel) return <div className="p-12 text-center text-slate-500">{t('hotel.info.notifications.hotelNotFound')}</div>;

    return (
        <div className="space-y-6">
            {/* Hidden Inputs */}
            <input
                type="file"
                ref={logoInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleLogoUpload}
            />
            <input
                type="file"
                ref={galleryInputRef}
                className="hidden"
                accept="image/*"
                multiple
                onChange={handleGalleryUpload}
            />

            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">{t('hotel.info.title')}</h1>
                <Button
                    onClick={handleSave}
                    disabled={!hasChanges || isSaving}
                    className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white"
                >
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    {t('common.save')}
                </Button>
            </div>

            {/* Logo & Images */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Image className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.photos.title')}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{t('hotel.info.sections.photos.description')}</p>
                </div>
                <div className="p-6 space-y-6">
                    {/* Logo */}
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.photos.logo')}</Label>
                        <div className="mt-2 flex items-center gap-4">
                            <div className="w-24 h-24 rounded-xl bg-[#8b7355] flex items-center justify-center overflow-hidden">
                                {hotel.logo ? (
                                    <img src={hotel.logo} alt="Logo" className="w-full h-full object-cover" />
                                ) : (
                                    <Building2 className="h-10 w-10 text-white" />
                                )}
                            </div>
                            <Button
                                variant="outline"
                                className="gap-2 bg-white border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white"
                                onClick={() => logoInputRef.current?.click()}
                            >
                                <Upload className="h-4 w-4" />
                                {t('common.upload')}
                            </Button>
                        </div>
                    </div>

                    {/* Gallery */}
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.photos.gallery')}</Label>
                        <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {(hotel.images || []).map((img, index) => (
                                <div key={index} className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                                    <img src={img} alt={`Hotel ${index + 1}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                            <button
                                className="aspect-video rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center hover:border-[#8b7355]/50 transition-colors"
                                onClick={() => galleryInputRef.current?.click()}
                            >
                                <div className="text-center">
                                    <Upload className="h-6 w-6 text-slate-400 mx-auto mb-1" />
                                    <span className="text-xs text-slate-500">{t('common.add')}</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Basic Info */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.basic.title')}</h3>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.basic.hotelName')}</Label>
                        <Input
                            value={hotel.name || ""}
                            onChange={(e) => updateField("name", e.target.value)}
                            className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                        />
                    </div>
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.basic.description')}</Label>
                        <Textarea
                            value={hotel.description || ""}
                            onChange={(e) => updateField("description", e.target.value)}
                            className="mt-2 min-h-[120px] bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            placeholder={t('hotel.info.sections.basic.descriptionPlaceholder')}
                        />
                    </div>
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.basic.aiInfo')}</Label>
                        <Textarea
                            value={hotel.additionalInfo || ""}
                            onChange={(e) => updateField("additionalInfo", e.target.value)}
                            className="mt-2 min-h-[100px] bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            placeholder={t('hotel.info.sections.basic.aiInfoPlaceholder')}
                        />
                        <p className="text-xs text-slate-400 mt-1">
                            {t('hotel.info.sections.basic.aiInfoHelp')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.location.title')}</h3>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label className="text-slate-600">{t('hotel.info.sections.location.country')}</Label>
                            <Input
                                value={hotel.country || ""}
                                onChange={(e) => updateField("country", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                        <div>
                            <Label className="text-slate-600">{t('hotel.info.sections.location.city')}</Label>
                            <Input
                                value={hotel.city || ""}
                                onChange={(e) => updateField("city", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                    </div>
                    <div>
                        <Label className="text-slate-600">{t('hotel.info.sections.location.address')}</Label>
                        <Input
                            value={hotel.address || ""}
                            onChange={(e) => updateField("address", e.target.value)}
                            className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                        />
                    </div>
                </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Phone className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.contacts.title')}</h3>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label className="flex items-center gap-2 text-slate-600">
                                <Phone className="h-4 w-4 text-slate-400" />
                                {t('hotel.info.sections.contacts.phone')}
                            </Label>
                            <Input
                                value={hotel.phone || ""}
                                onChange={(e) => updateField("phone", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                        <div>
                            <Label className="flex items-center gap-2 text-slate-600">
                                <Mail className="h-4 w-4 text-slate-400" />
                                {t('hotel.info.sections.contacts.email')}
                            </Label>
                            <Input
                                value={hotel.email || ""}
                                onChange={(e) => updateField("email", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                    </div>
                    <div>
                        <Label className="flex items-center gap-2 text-slate-600">
                            <Globe className="h-4 w-4 text-slate-400" />
                            {t('hotel.info.sections.contacts.website')}
                        </Label>
                        <Input
                            value={hotel.website || ""}
                            onChange={(e) => updateField("website", e.target.value)}
                            className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            placeholder="https://"
                        />
                    </div>
                </div>
            </div>

            {/* Check-in/out */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.checkInOut.title')}</h3>
                    </div>
                </div>
                <div className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label className="text-slate-600">{t('hotel.info.sections.checkInOut.checkIn')}</Label>
                            <Input
                                type="time"
                                value={hotel.checkInTime || "14:00"}
                                onChange={(e) => updateField("checkInTime", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                        <div>
                            <Label className="text-slate-600">{t('hotel.info.sections.checkInOut.checkOut')}</Label>
                            <Input
                                type="time"
                                value={hotel.checkOutTime || "12:00"}
                                onChange={(e) => updateField("checkOutTime", e.target.value)}
                                className="mt-2 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Commission */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <h3 className="font-semibold text-slate-700">{t('hotel.info.sections.commission.title')}</h3>
                    <p className="text-sm text-slate-600 mt-1">{t('hotel.info.sections.commission.description')}</p>
                </div>
                <div className="p-6">
                    <div className="flex items-center gap-4">
                        <Input
                            type="number"
                            value={hotel.commissionPercent || 4.0}
                            onChange={(e) => updateField("commissionPercent", parseFloat(e.target.value) || 0)}
                            className="w-24 bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            step="0.1"
                            min="0"
                            max="100"
                        />
                        <span className="text-slate-600">%</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                        {t('hotel.info.sections.commission.help')}
                    </p>
                </div>
            </div>
        </div>
    );
}
