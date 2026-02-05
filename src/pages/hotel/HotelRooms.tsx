import { useState, useRef } from "react";
import { Plus, GripVertical, Menu, FileSpreadsheet, Upload, Download, Loader2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";
import { useTranslation } from "react-i18next";

interface RoomCategory {
    id: string;
    name: string;
    shortName: string;
    description?: string;
    photoCount: number;
    mainPlaces: number;
    extraPlaces: number | null;
    basePrice?: number;
    isActive: boolean;
}

const initialRooms: RoomCategory[] = [
    { id: "1", name: "Барнхаус", shortName: "Барнхаус", photoCount: 8, mainPlaces: 2, extraPlaces: 2, basePrice: 12000, isActive: true },
    { id: "2", name: "Купол с панорамным видом", shortName: "Купол с панорамным видом", photoCount: 7, mainPlaces: 2, extraPlaces: 2, basePrice: 15000, isActive: true },
    { id: "3", name: "Купол с панорамным видом с купелью", shortName: "Купол с панорамным видом с купелью", photoCount: 7, mainPlaces: 2, extraPlaces: 2, basePrice: 18000, isActive: true },
    { id: "4", name: "ГеоКупол с панорамным окном", shortName: "ГеоКупол с панорамным окном", photoCount: 7, mainPlaces: 2, extraPlaces: 3, basePrice: 16000, isActive: true },
    { id: "5", name: "ГеоКупол с панорамным окном с купелью", shortName: "ГеоКупол с панорамным окном с купелью", photoCount: 7, mainPlaces: 2, extraPlaces: 3, basePrice: 20000, isActive: true },
    { id: "6", name: "Капсула с видом на Оку", shortName: "Эко-капсула", photoCount: 5, mainPlaces: 2, extraPlaces: 1, basePrice: 8000, isActive: true },
    { id: "7", name: "Капсула в лесу с купелью", shortName: "Капсула в лесу с купелью", photoCount: 5, mainPlaces: 2, extraPlaces: 1, basePrice: 11000, isActive: true },
    { id: "8", name: "Семейный трехкомнатный люкс", shortName: "302", photoCount: 6, mainPlaces: 2, extraPlaces: 3, basePrice: 25000, isActive: true },
    { id: "9", name: "Большой двухуровневый люкс", shortName: "304", photoCount: 6, mainPlaces: 2, extraPlaces: 3, basePrice: 28000, isActive: true },
    { id: "10", name: "Двухместный номер с видом на Оку и собственным балконом", shortName: "Ростропович", photoCount: 5, mainPlaces: 2, extraPlaces: 1, basePrice: 14000, isActive: true },
    { id: "11", name: "Тихий двухместный номер с балконом", shortName: "309", photoCount: 3, mainPlaces: 2, extraPlaces: 1, basePrice: 10000, isActive: true },
    { id: "12", name: "Одноместный номер (Рыбацкий)", shortName: "Рыбацкий номер", photoCount: 4, mainPlaces: 1, extraPlaces: null, basePrice: 6000, isActive: true },
    { id: "13", name: '"Орбита", капсула с камином', shortName: "Орбита", photoCount: 9, mainPlaces: 2, extraPlaces: 2, basePrice: 18000, isActive: true },
    { id: "14", name: "Дубльдом на Оке 82", shortName: "82", photoCount: 6, mainPlaces: 2, extraPlaces: 2, basePrice: 13000, isActive: true },
    { id: "15", name: "Дубльдом на Оке № 81", shortName: "81", photoCount: 7, mainPlaces: 2, extraPlaces: 2, basePrice: 13000, isActive: true },
    { id: "16", name: "Домик на дереве", shortName: "Домик на дереве", photoCount: 5, mainPlaces: 2, extraPlaces: 1, basePrice: 15000, isActive: true },
    { id: "17", name: "Домик на дереве с купелью", shortName: "Домик на дереве с купелью", photoCount: 6, mainPlaces: 2, extraPlaces: 1, basePrice: 19000, isActive: true },
    { id: "18", name: "Баня", shortName: "Баня", photoCount: 5, mainPlaces: 4, extraPlaces: 2, basePrice: 8000, isActive: false },
    { id: "19", name: "Сап-доска", shortName: "Сап-доска", photoCount: 0, mainPlaces: 1, extraPlaces: null, basePrice: 1500, isActive: false },
    { id: "20", name: "Купол с купелью", shortName: "Купол с купелью", photoCount: 6, mainPlaces: 2, extraPlaces: 1, basePrice: 17000, isActive: true },
];

export default function HotelRooms() {
    const { toast } = useToast();
    const [rooms, setRooms] = useState<RoomCategory[]>(initialRooms);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
    const [isPhotoDialogOpen, setIsPhotoDialogOpen] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
    const [isImporting, setIsImporting] = useState(false);
    const [importPreview, setImportPreview] = useState<RoomCategory[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [newRoom, setNewRoom] = useState({
        name: "",
        shortName: "",
        mainPlaces: 2,
        extraPlaces: 0,
        basePrice: 0,
    });
    const { t } = useTranslation();

    const toggleRoomActive = (id: string) => {
        setRooms(rooms.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r)));
    };

    const handleAddRoom = () => {
        const room: RoomCategory = {
            id: `room-${Date.now()}`,
            name: newRoom.name,
            shortName: newRoom.shortName || newRoom.name,
            photoCount: 0,
            mainPlaces: newRoom.mainPlaces,
            extraPlaces: newRoom.extraPlaces || null,
            basePrice: newRoom.basePrice,
            isActive: true,
        };
        setRooms([...rooms, room]);
        setNewRoom({ name: "", shortName: "", mainPlaces: 2, extraPlaces: 0, basePrice: 0 });

        setIsAddDialogOpen(false);
        toast({
            title: t('hotel.rooms.notifications.categoryAdded'),
            description: `"${room.name}" ${t('hotel.rooms.notifications.successfullyCreated')}`,
        });
    };

    // Excel Import Handler
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsImporting(true);
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const data = event.target?.result;
                const workbook = XLSX.read(data, { type: "binary" });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet);

                // Map Excel columns to RoomCategory
                const importedRooms: RoomCategory[] = jsonData.map((row: any, index: number) => ({
                    id: `import-${Date.now()}-${index}`,
                    name: row["Название"] || row["name"] || row["Name"] || "",
                    shortName: row["Сокращение"] || row["shortName"] || row["Short Name"] || row["Название"] || "",
                    description: row["Описание"] || row["description"] || row["Description"] || "",
                    photoCount: 0,
                    mainPlaces: parseInt(row["Основных мест"] || row["mainPlaces"] || row["Main Places"] || "2") || 2,
                    extraPlaces: row["Доп. мест"] !== undefined ? (parseInt(row["Доп. мест"]) || null) : (row["extraPlaces"] !== undefined ? (parseInt(row["extraPlaces"]) || null) : null),
                    basePrice: parseFloat(row["Цена"] || row["price"] || row["Price"] || "0") || undefined,
                    isActive: true,
                })).filter((r: RoomCategory) => r.name); // Filter out empty rows

                setImportPreview(importedRooms);
                toast({
                    title: t('hotel.rooms.notifications.fileUploaded'),
                    description: t('hotel.rooms.notifications.categoriesFound', { count: importedRooms.length }),
                });
            } catch (error) {
                console.error("Excel parse error:", error);
                toast({
                    title: t('common.error'),
                    description: t('hotel.rooms.notifications.fileReadError'),
                    variant: "destructive",
                });
            } finally {
                setIsImporting(false);
            }
        };

        reader.onerror = () => {
            setIsImporting(false);
            toast({
                title: t('common.error'),
                description: t('hotel.rooms.notifications.uploadError'),
                variant: "destructive",
            });
        };

        reader.readAsBinaryString(file);
    };

    const confirmImport = () => {
        setRooms([...rooms, ...importPreview]);
        setImportPreview([]);
        setIsImportDialogOpen(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
        toast({
            title: t('hotel.rooms.notifications.importCompleted'),
            description: t('hotel.rooms.notifications.categoriesAdded', { count: importPreview.length }),
        });
    };

    // Download Excel template
    const downloadTemplate = () => {
        const templateData = [
            { "Название": "Пример: Люкс с видом на море", "Сокращение": "Люкс", "Основных мест": 2, "Доп. мест": 1, "Описание": "Описание номера", "Цена": 5000 },
            { "Название": "Пример: Стандарт", "Сокращение": "Стандарт", "Основных мест": 2, "Доп. мест": 0, "Описание": "", "Цена": 3000 },
        ];
        const ws = XLSX.utils.json_to_sheet(templateData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Номера");
        XLSX.writeFile(wb, "шаблон_номеров.xlsx");
        toast({
            title: t('hotel.rooms.notifications.templateDownloaded'),
            description: t('hotel.rooms.notifications.fillTemplate'),
        });
    };

    const openPhotoDialog = (room: RoomCategory) => {
        setSelectedRoom(room);
        setIsPhotoDialogOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">{t('hotel.rooms.title')}</h1>
                <div className="flex gap-2">
                    {/* Import Button */}
                    <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="gap-2 border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white">
                                <FileSpreadsheet className="h-4 w-4" />
                                {t('hotel.rooms.importExcel')}
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                            <DialogHeader>
                                <DialogTitle>{t('hotel.rooms.importDialog.title')}</DialogTitle>
                                <DialogDescription>
                                    {t('hotel.rooms.importDialog.description')}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                {/* Template Download */}
                                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                                    <FileSpreadsheet className="h-10 w-10 text-[#8b7355]" />
                                    <div className="flex-1">
                                        <p className="font-medium text-slate-700">{t('hotel.rooms.importDialog.template')}</p>
                                        <p className="text-sm text-slate-500">{t('hotel.rooms.importDialog.downloadTemplate')}</p>
                                    </div>
                                    <Button variant="outline" onClick={downloadTemplate} className="gap-2 border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white">
                                        <Download className="h-4 w-4" />
                                        {t('common.download')}
                                    </Button>
                                </div>

                                {/* File Upload */}
                                <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:border-[#8b7355]/50 transition-colors">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".xlsx,.xls,.csv"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                        id="excel-upload"
                                    />
                                    <label htmlFor="excel-upload" className="cursor-pointer">
                                        {isImporting ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <Loader2 className="h-10 w-10 animate-spin text-slate-400" />
                                                <span className="text-slate-500">{t('common.loading')}</span>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center gap-2">
                                                <Upload className="h-10 w-10 text-slate-400" />
                                                <span className="text-slate-600 font-medium">{t('hotel.rooms.importDialog.clickToUpload')}</span>
                                                <span className="text-xs text-slate-400">{t('hotel.rooms.importDialog.formats')}</span>
                                            </div>
                                        )}
                                    </label>
                                </div>

                                {/* Preview */}
                                {importPreview.length > 0 && (
                                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                                        <div className="bg-[#f5f0e8] px-4 py-2 border-b border-slate-200">
                                            <span className="font-medium text-slate-700">{t('hotel.rooms.importDialog.preview')} ({importPreview.length} {t('hotel.rooms.importDialog.records')})</span>
                                        </div>
                                        <div className="max-h-48 overflow-y-auto">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>{t('hotel.rooms.table.name')}</TableHead>
                                                        <TableHead>{t('hotel.rooms.table.shortName')}</TableHead>
                                                        <TableHead className="text-center">{t('hotel.rooms.table.places')}</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {importPreview.slice(0, 10).map((room) => (
                                                        <TableRow key={room.id}>
                                                            <TableCell className="font-medium">{room.name}</TableCell>
                                                            <TableCell className="text-slate-600">{room.shortName}</TableCell>
                                                            <TableCell className="text-center">{room.mainPlaces}{room.extraPlaces ? `+${room.extraPlaces}` : ""}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                    {importPreview.length > 10 && (
                                                        <TableRow>
                                                            <TableCell colSpan={3} className="text-center text-slate-500">
                                                                {t('hotel.rooms.importDialog.moreRecords', { count: importPreview.length - 10 })}
                                                            </TableCell>
                                                        </TableRow>
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => { setIsImportDialogOpen(false); setImportPreview([]); }}>
                                    {t('common.cancel')}
                                </Button>
                                <Button
                                    onClick={confirmImport}
                                    disabled={importPreview.length === 0}
                                    className="bg-[#8b7355] hover:bg-[#1e2a3b]"
                                >
                                    {t('hotel.rooms.importDialog.import')} {importPreview.length > 0 && `(${importPreview.length})`}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    {/* Add Category Button */}
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#8b7355] hover:bg-[#1e2a3b] text-white gap-2">
                                <Plus className="h-4 w-4" />
                                {t('hotel.rooms.addCategory')}
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{t('hotel.rooms.addDialog.title')}</DialogTitle>
                                <DialogDescription>
                                    {t('hotel.rooms.addDialog.description')}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div>
                                    <Label>{t('hotel.rooms.addDialog.categoryName')}</Label>
                                    <Input
                                        value={newRoom.name}
                                        onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                                        placeholder={t('hotel.rooms.addDialog.namePlaceholder')}
                                        className="mt-2"
                                    />
                                </div>
                                <div>
                                    <Label>{t('hotel.rooms.addDialog.shortName')}</Label>
                                    <Input
                                        value={newRoom.shortName}
                                        onChange={(e) => setNewRoom({ ...newRoom, shortName: e.target.value })}
                                        placeholder={t('hotel.rooms.addDialog.shortNamePlaceholder')}
                                        className="mt-2"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>{t('hotel.rooms.addDialog.mainPlaces')}</Label>
                                        <Input
                                            type="number"
                                            value={newRoom.mainPlaces}
                                            onChange={(e) => setNewRoom({ ...newRoom, mainPlaces: parseInt(e.target.value) || 0 })}
                                            min={1}
                                            className="mt-2"
                                        />
                                    </div>
                                    <div>
                                        <Label>{t('hotel.rooms.addDialog.extraPlaces')}</Label>
                                        <Input
                                            type="number"
                                            value={newRoom.extraPlaces}
                                            onChange={(e) => setNewRoom({ ...newRoom, extraPlaces: parseInt(e.target.value) || 0 })}
                                            min={0}
                                            className="mt-2"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label>{t('hotel.rooms.addDialog.priceFrom')}</Label>
                                    <Input
                                        type="number"
                                        value={newRoom.basePrice}
                                        onChange={(e) => setNewRoom({ ...newRoom, basePrice: parseInt(e.target.value) || 0 })}
                                        min={0}
                                        className="mt-2"
                                        placeholder={t('hotel.rooms.addDialog.pricePlaceholder')}
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white">
                                    {t('common.cancel')}
                                </Button>
                                <Button
                                    onClick={handleAddRoom}
                                    disabled={!newRoom.name}
                                    className="bg-[#8b7355] hover:bg-[#1e2a3b]"
                                >
                                    {t('common.add')}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {/* Warning */}
            <Alert className="bg-amber-50 border-amber-200">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                    <strong>{t('hotel.rooms.warning.title')}</strong> {t('hotel.rooms.warning.description')}
                </AlertDescription>
            </Alert>

            {/* Photo Upload Dialog */}
            <Dialog open={isPhotoDialogOpen} onOpenChange={setIsPhotoDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{t('hotel.rooms.photoDialog.title')}</DialogTitle>
                        <DialogDescription>
                            {selectedRoom?.name}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:border-[#8b7355]/50 transition-colors cursor-pointer">
                            <div className="flex flex-col items-center gap-2">
                                <Image className="h-10 w-10 text-slate-400" />
                                <span className="text-slate-600 font-medium">{t('hotel.rooms.photoDialog.dragAndDrop')}</span>
                                <span className="text-xs text-slate-400">{t('hotel.rooms.photoDialog.clickToSelect')}</span>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            {t('hotel.rooms.photoDialog.recommendation')}
                        </p>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsPhotoDialogOpen(false)} className="border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white">
                            {t('common.close')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-[#f5f0e8] hover:bg-[#f5f0e8]">
                            <TableHead className="w-8"></TableHead>
                            <TableHead className="w-16 text-center font-semibold text-slate-700">{t('hotel.rooms.table.active')}</TableHead>
                            <TableHead className="font-semibold text-slate-700">{t('hotel.rooms.table.name')}</TableHead>
                            <TableHead className="font-semibold text-slate-700">{t('hotel.rooms.table.shortName')}</TableHead>
                            <TableHead className="text-center font-semibold text-slate-700">{t('hotel.rooms.table.photo')}</TableHead>
                            <TableHead className="text-center font-semibold text-slate-700">{t('hotel.rooms.table.mainPlaces')}</TableHead>
                            <TableHead className="text-center font-semibold text-slate-700">{t('hotel.rooms.table.extraPlaces')}</TableHead>
                            <TableHead className="text-right font-semibold text-slate-700">{t('hotel.rooms.table.priceFrom')}</TableHead>
                            <TableHead className="text-center font-semibold text-slate-700">{t('hotel.rooms.table.action')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rooms.map((room) => (
                            <TableRow key={room.id} className="hover:bg-slate-50/50">
                                <TableCell className="w-8 text-center">
                                    <GripVertical className="h-4 w-4 text-slate-300 cursor-move" />
                                </TableCell>
                                <TableCell className="text-center">
                                    <Switch
                                        checked={room.isActive}
                                        onCheckedChange={() => toggleRoomActive(room.id)}
                                        className="data-[state=checked]:bg-[#8b7355]"
                                    />
                                </TableCell>
                                <TableCell>
                                    <a href="#" className="text-blue-600 hover:underline font-medium">
                                        {room.name}
                                    </a>
                                </TableCell>
                                <TableCell className="text-slate-600">{room.shortName}</TableCell>
                                <TableCell className="text-center">
                                    <button onClick={() => openPhotoDialog(room)}>
                                        {room.photoCount > 0 ? (
                                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-0 min-w-[28px] cursor-pointer">
                                                {room.photoCount}
                                            </Badge>
                                        ) : (
                                            <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-0 cursor-pointer">
                                                {t('common.no')}
                                            </Badge>
                                        )}
                                    </button>
                                </TableCell>
                                <TableCell className="text-center text-slate-700">{room.mainPlaces}</TableCell>
                                <TableCell className="text-center text-slate-700">
                                    {room.extraPlaces !== null ? room.extraPlaces : "—"}
                                </TableCell>
                                <TableCell className="text-right text-slate-700 font-medium">
                                    {room.basePrice ? `${room.basePrice.toLocaleString('ru-RU')} ₽` : "—"}
                                </TableCell>
                                <TableCell className="text-center">
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Menu className="h-4 w-4 text-slate-400" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
