"use client";

import { useState, useRef, useEffect } from "react";
import { HouseHeart, ChevronLeft, Upload, X, Trash2 } from "lucide-react";
import { Building } from "@/lib/types/building";
import { updateBuilding, deleteBuilding } from "@/lib/services/buildings.service";
import ConfirmDeleteModal from "@/components/modals/ConfirmDeleteModal";

interface EditBuildingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  building: Building;
}

interface FormData {
  buildingName: string;
  address: string;
  description: string;
  imageUrl: string;
  yearBuilt: string;
  earlierUse: string;
  submitterName: string;
  submitterEmail: string;
  isOwner: string;
  ownerWishes: string;
}

export default function EditBuildingModal({
  isOpen,
  onClose,
  onSuccess,
  building,
}: EditBuildingModalProps) {
  const [formData, setFormData] = useState<FormData>({
    buildingName: "",
    address: "",
    description: "",
    imageUrl: "",
    yearBuilt: "",
    earlierUse: "",
    submitterName: "",
    submitterEmail: "",
    isOwner: "",
    ownerWishes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Populate form with building data when modal opens
  useEffect(() => {
    if (isOpen && building) {
      // Convert year_built number to string format
      let yearBuiltValue = "";
      if (building.year_built) {
        const year = building.year_built;
        if (year < 1850) yearBuiltValue = "before1850";
        else if (year >= 1850 && year < 1920) yearBuiltValue = "1850-1920";
        else if (year >= 1920 && year < 1955) yearBuiltValue = "1920-1955";
        else if (year >= 1955 && year < 1975) yearBuiltValue = "1955-1975";
        else if (year >= 1975 && year < 1995) yearBuiltValue = "1975-1995";
        else if (year >= 1995) yearBuiltValue = "1995-now";
      }

      // Convert is_owner boolean to string
      let isOwnerValue = "";
      if (building.is_owner !== null) {
        isOwnerValue = building.is_owner ? "yes" : "no";
      }

      setFormData({
        buildingName: building.name || "",
        address: building.address || "",
        description: building.description || "",
        imageUrl: building.image_url || "",
        yearBuilt: yearBuiltValue,
        earlierUse: building.earlier_use || "",
        submitterName: building.submitter_name || "",
        submitterEmail: building.submitter_email || "",
        isOwner: isOwnerValue,
        ownerWishes: building.owner_wishes || "",
      });

      // Set image preview if building has an image
      if (building.image_url) {
        setImagePreview(building.image_url);
      }
    }
  }, [isOpen, building]);

  if (!isOpen) return null;

  // Handle image file selection
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      setErrors(["Ugyldig filtype. Kun JPEG, PNG, WebP og GIF er tillatt."]);
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setErrors(["Filen er for stor. Maksimal størrelse er 5MB."]);
      return;
    }

    setSelectedImage(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    setErrors([]);
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setFormData({ ...formData, imageUrl: "" });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    // Basic validation
    const validationErrors: string[] = [];
    if (!formData.address.trim()) {
      validationErrors.push("Adresse er påkrevd");
    }
    if (!formData.submitterName.trim()) {
      validationErrors.push("Navn er påkrevd");
    }
    if (!formData.submitterEmail.trim()) {
      validationErrors.push("E-post er påkrevd");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl = formData.imageUrl;

      // Upload image if a new one is selected
      if (selectedImage) {
        setIsUploadingImage(true);
        // TODO: Implement image upload when uploadBuildingImage service is available
        // For now, we'll keep the existing image URL
        setIsUploadingImage(false);
      }

      // Convert year_built string to number
      let yearBuiltNumber: number | null = null;
      if (formData.yearBuilt && formData.yearBuilt !== "unknown") {
        const yearRanges: Record<string, number> = {
          "before1850": 1800,
          "1850-1920": 1885,
          "1920-1955": 1937,
          "1955-1975": 1965,
          "1975-1995": 1985,
          "1995-now": 2010,
        };
        yearBuiltNumber = yearRanges[formData.yearBuilt] || null;
      }

      // Convert is_owner string to boolean
      let isOwnerBoolean: boolean | null = null;
      if (formData.isOwner === "yes") isOwnerBoolean = true;
      else if (formData.isOwner === "no") isOwnerBoolean = false;

      // Prepare update data
      const updates = {
        name: formData.buildingName,
        address: formData.address,
        description: formData.description || null,
        image_url: imageUrl || null,
        year_built: yearBuiltNumber,
        earlier_use: formData.earlierUse || null,
        submitter_name: formData.submitterName,
        submitter_email: formData.submitterEmail,
        is_owner: isOwnerBoolean,
        owner_wishes: formData.ownerWishes || null,
      };

      const { data, error } = await updateBuilding(building.id, updates);

      if (error) {
        setErrors(["Det oppstod en feil ved oppdatering av bygget. Vennligst prøv igjen."]);
        setIsSubmitting(false);
        return;
      }

      // Success - close modal and refresh
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error updating building:", error);
      setErrors(["Det oppstod en feil ved oppdatering av bygget. Vennligst prøv igjen."]);
    } finally {
      setIsSubmitting(false);
      setIsUploadingImage(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    setShowDeleteConfirm(false);
    setIsDeleting(true);
    setErrors([]);

    try {
      const { success, error } = await deleteBuilding(building.id);

      if (error || !success) {
        setErrors(["Det oppstod en feil ved sletting av bygget. Vennligst prøv igjen."]);
        setIsDeleting(false);
        return;
      }

      // Success - close modal and refresh
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error deleting building:", error);
      setErrors(["Det oppstod en feil ved sletting av bygget. Vennligst prøv igjen."]);
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col">
        {/* Modal Header - Fixed */}
        <div className="flex-shrink-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-4 md:px-6 py-10 flex items-center justify-between rounded-t-2xl">
          <h1 className="text-2xl font-bold">Rediger bygg</h1>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 bg-[#FBFBFB] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-sm rounded-md transition-colors"
          >
            Lukk
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content - Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
          {/* Back Link */}
          {/* <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            Tilbake
          </button> */}

          {/* Title */}
          {/* <h1 className="text-2xl font-bold mb-6">Rediger bygg</h1> */}

          {/* Error Messages */}
          {errors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <h4 className="text-sm font-semibold text-red-800 dark:text-red-200 mb-2">
                Vennligst rett følgende feil:
              </h4>
              <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Section: Har bygget et navn eller kallenavn? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Har bygget et navn eller kallenavn?</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Skriv inn navnet hvis du vet. Vet du ikke la det stå blankt.
            </p>
            <input
              type="text"
              name="buildingName"
              value={formData.buildingName}
              onChange={handleChange}
              placeholder="Navn kallenavn"
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm"
            />
          </div>

          {/* Section: Hvor ligger bygget? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Hvor ligger bygget?</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Skriv inn en adresse, eller naviger i kartet for å velge byggets plassering.
            </p>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Skriv adresse her"
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm"
            />
          </div>

          {/* Section: Fortell litt om bygget */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Fortell litt om bygget</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Legg til en kort beskrivelse av lokalet. Beskriv bygningens tilstand, tidligere bruk, størrelse og andre relevante detaljer som kan være nyttige for interesserte.
            </p>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Skriv beskrivelse her"
              rows={3}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 resize-none text-sm"
            />
          </div>

          {/* Section: Last opp bilde */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Last opp bilde</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Legg ved et bilde.
            </p>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              onChange={handleImageSelect}
              className="hidden"
            />

            {/* Upload area with dashed border */}
            <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg p-8 flex flex-col items-center justify-center min-h-[200px]">
              {imagePreview ? (
                // Image preview
                <div className="relative w-full">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-auto rounded-md max-h-[300px] object-contain"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                    title="Fjern bilde"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                // Upload button
                <button
                  type="button"
                  onClick={handleUploadClick}
                  disabled={isUploadingImage}
                  className="px-6 py-3 bg-[#1a3d2e] hover:bg-[#152f23] disabled:bg-neutral-400 text-white text-sm rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  {isUploadingImage ? "Laster opp..." : "Last opp bilde"}
                </button>
              )}
            </div>
          </div>

          {/* Section: Når er bygget fra? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Når er bygget fra?</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Angi når bygningen ble oppført. Vet du ikke, gi et anslag.
            </p>
            <select
              name="yearBuilt"
              value={formData.yearBuilt}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="">Ikke valgt</option>
              <option value="unknown">Vet ikke</option>
              <option value="before1850">Før 1850</option>
              <option value="1850-1920">1850–1920</option>
              <option value="1920-1955">1920–1955</option>
              <option value="1955-1975">1955–1975</option>
              <option value="1975-1995">1975–1995</option>
              <option value="1995-now">1995–nå</option>
            </select>
          </div>

          {/* Section: Hva har bygget blitt brukt til tidligere? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Hva har bygget blitt brukt til tidligere?</h3>
            <select
              name="earlierUse"
              value={formData.earlierUse}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="">Ikke valgt</option>
              <option value="unknown">Vet ikke</option>
              <option value="residential">Bolig</option>
              <option value="farm">Gård</option>
              <option value="school">Skole</option>
              <option value="industrial">Industri</option>
              <option value="health">Helse</option>
              <option value="shop-office">Butikk/kontor</option>
              <option value="assembly-hall">Forsamlingshus</option>
              <option value="municipal-building">Kommunehus</option>
              <option value="warehouse">Lager</option>
              <option value="other">Annet</option>
            </select>
          </div>

          {/* Section: Hva er navnet ditt? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Hva er navnet ditt? *</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Navn på eier eller kontaktperson
            </p>
            <input
              type="text"
              name="submitterName"
              value={formData.submitterName}
              onChange={handleChange}
              placeholder="Skriv ditt navn"
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm"
            />
          </div>

          {/* Section: Hva er e-posten din? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Hva er e-posten din? *</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              For de som ønsker kontakt angående lokalet
            </p>
            <input
              type="email"
              name="submitterEmail"
              value={formData.submitterEmail}
              onChange={handleChange}
              placeholder="Skriv din e-post"
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm"
            />
          </div>

          {/* Section: Eier du bygget? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Eier du bygget?</h3>
            <select
              name="isOwner"
              value={formData.isOwner}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="">Ja eller nei</option>
              <option value="yes">Ja</option>
              <option value="no">Nei</option>
            </select>
          </div>

          {/* Section: Hva er dine ønsker for bygget? */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Hva er dine ønsker for bygget?</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-3">
              Har du tanker om hva det kan brukes til?
            </p>
            <select
              name="ownerWishes"
              value={formData.ownerWishes}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700
                       rounded-md focus:ring-2 focus:ring-[#1a3d2e] focus:border-transparent
                       bg-white dark:bg-neutral-800 text-sm appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="">Ikke valgt</option>
              <option value="unknown">Vet ikke</option>
              <option value="rehabilitate">Rehabilitere</option>
              <option value="sell">Selge</option>
              <option value="get-input">Få innspill til ny bruk</option>
              <option value="find-partners">Finne samarbeidspartnere</option>
            </select>
          </div>
        </form>

        {/* Modal Footer - Fixed */}
        <div className="flex-shrink-0 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 px-4 md:px-6 py-4 rounded-b-2xl">
          <div className="flex items-center gap-3">
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={
                isSubmitting ||
                isUploadingImage ||
                !formData.address.trim() ||
                !formData.submitterName.trim() ||
                !formData.submitterEmail.trim()
              }
              className="px-6 py-2.5 bg-[#1a3d2e] hover:bg-[#152f23]
                       disabled:bg-neutral-300 disabled:cursor-not-allowed
                       text-white text-sm rounded-lg transition-colors font-medium"
            >
              {isUploadingImage
                ? "Laster opp bilde..."
                : isSubmitting
                ? "Oppdaterer..."
                : "Lagre endiringer"}
            </button>
            <button
              type="button"
              onClick={handleDeleteClick}
              disabled={isDeleting || isSubmitting || isUploadingImage}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#FCE8E8] hover:bg-[#FADEDE]
                       disabled:bg-neutral-300 disabled:cursor-not-allowed
                       text-[#991B1B] disabled:text-neutral-500 text-sm rounded-lg transition-colors font-medium"
            >
              <Trash2 className="w-4 h-4" />
              {isDeleting ? "Sletter..." : "Slett"}
            </button>
          </div>
        </div>
      </div>

      {/* Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={showDeleteConfirm}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}


