// DOM Elements
const galleryGrid = document.getElementById("gallery-grid");
const uploadForm = document.getElementById("upload-form");
const fileInput = document.getElementById("file-input");
const deleteBtn = document.getElementById("delete-btn");
const downloadBtn = document.getElementById("download-btn");
const showAllBtn = document.getElementById("show-all");
const showPhotosBtn = document.getElementById("show-photos");
const showVideosBtn = document.getElementById("show-videos");

const isAdminMode = Boolean(deleteBtn);

// Track selected items by object reference to avoid index-shift bugs on multi-delete
const selectedItems = new Set();
let activeFilter = showPhotosBtn ? "image" : "all";

let galleryItems = [
    {
        url: "../images/fire.webp",
        srcset: "../images/fire-480.webp 480w, ../images/fire.webp 1200w",
        sizes: "(max-width: 640px) 92vw, (max-width: 960px) 92vw, 66vw",
        width: 1200,
        height: 808,
        type: "image/webp",
        alt: "Sacred Yajna fire ceremony illuminated against darkness",
        caption: "Sacred Fire Ceremony (Yajna)"
    },
    {
        url: "../images/vision_of_education.webp",
        width: 768,
        height: 576,
        type: "image/webp",
        alt: "Young Gurukul students meditating calmly facing sunlit hills",
        caption: "Contemplative Youth Dialogue"
    },
    {
        url: "../images/fire_3_opt.webp",
        width: 1000,
        height: 1500,
        type: "image/webp",
        alt: "Evening Sandhya fire lit against twilight blue sky",
        caption: "Sandhya Dusk & Reflection"
    },
    {
        url: "../images/card6-1080.webp",
        srcset: "../images/card6-540.webp 540w, ../images/card6-1080.webp 1080w",
        sizes: "(max-width: 640px) 92vw, 33vw",
        width: 1080,
        height: 610,
        type: "image/webp",
        alt: "Lord Rama artwork from the Valmiki Ramayana edition",
        caption: "Valmiki Ramayana Edition"
    },
    {
        url: "../images/BG Recitation _0.webp",
        srcset: "../images/BG%20Recitation%20_0-480.webp 480w, ../images/BG%20Recitation%20_0.webp 762w",
        sizes: "(max-width: 640px) 92vw, 33vw",
        width: 762,
        height: 563,
        type: "image/webp",
        alt: "Bhagavad Gita recitation at Gurukulam",
        caption: "Bhagavad Gita Recitation"
    },
    {
        url: "../images/fire_2_opt.webp",
        srcset: "../images/fire_2_opt-480.webp 480w, ../images/fire_2_opt.webp 1000w",
        sizes: "(max-width: 640px) 92vw, 33vw",
        width: 1000,
        height: 991,
        type: "image/webp",
        alt: "Glowing sacred bonfire with rising embers",
        caption: "Evening Agnihotra Embers"
    },
    { url: "../images/card3.jpg", width: 310, height: 162, type: "image/jpeg", alt: "Gurukulam campus life", caption: "Campus & Tradition" },
    { url: "../images/card4.jpg", width: 257, height: 196, type: "image/jpeg", alt: "Vedic wisdom manuscripts", caption: "Vedic Manuscripts" },
    { url: "../images/card5.jpg", width: 600, height: 450, type: "image/jpeg", alt: "Traditional devotional artwork", caption: "Shri Ram Darbar" }
];

function getFilteredItems(filter = activeFilter) {
    if (filter === "all") return galleryItems;
    return galleryItems.filter((item) => item.type.startsWith(filter));
}

function renderGallery(items) {
    if (!galleryGrid) return;

    galleryGrid.textContent = "";

    if (items.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.className = "gallery-empty-state";
        emptyState.textContent = activeFilter === "video"
            ? "No videos available yet."
            : "No gallery items available yet.";
        galleryGrid.appendChild(emptyState);
        return;
    }

    items.forEach((item, index) => {
        const figure = document.createElement("figure");
        figure.className = "gallery-item";

        if (item.type.startsWith("image")) {
            const img = document.createElement("img");
            img.src = item.url;
            if (item.srcset) img.srcset = item.srcset;
            if (item.sizes) img.sizes = item.sizes;
            img.alt = item.alt || `Gurukulam gallery photo ${index + 1}`;
            img.width = item.width || 400;
            img.height = item.height || 300;
            if (index === 0) {
                img.fetchPriority = "high";
            } else if (index >= 6) {
                img.loading = "lazy";
            }
            img.decoding = "async";
            figure.appendChild(img);
        } else {
            const video = document.createElement("video");
            video.controls = true;
            video.preload = "metadata";
            const source = document.createElement("source");
            source.src = item.url;
            source.type = item.type;
            video.appendChild(source);
            figure.appendChild(video);
        }

        if (item.caption) {
            const cap = document.createElement("figcaption");
            cap.className = "gallery-caption";
            cap.textContent = item.caption;
            figure.appendChild(cap);
        }

        if (isAdminMode) {
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "select-checkbox";
            checkbox.checked = selectedItems.has(item);
            checkbox.setAttribute("aria-label", `Select ${item.alt || "gallery item"}`);
            checkbox.addEventListener("change", (e) => {
                if (e.target.checked) selectedItems.add(item);
                else selectedItems.delete(item);
            });
            figure.appendChild(checkbox);
        }

        galleryGrid.appendChild(figure);
    });
}

function setActiveFilterButton(activeBtn) {
    [showAllBtn, showPhotosBtn, showVideosBtn].forEach((btn) => {
        if (!btn) return;
        const isActive = btn === activeBtn;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });
}

function filterGallery(type) {
    activeFilter = type;
    renderGallery(getFilteredItems(type));
}

setActiveFilterButton(showPhotosBtn || showAllBtn);
if (galleryGrid) {
    renderGallery(getFilteredItems(activeFilter));
}

if (showAllBtn) {
    showAllBtn.addEventListener("click", () => {
        filterGallery("all");
        setActiveFilterButton(showAllBtn);
    });
}
if (showPhotosBtn) {
    showPhotosBtn.addEventListener("click", () => {
        filterGallery("image");
        setActiveFilterButton(showPhotosBtn);
    });
}
if (showVideosBtn) {
    showVideosBtn.addEventListener("click", () => {
        filterGallery("video");
        setActiveFilterButton(showVideosBtn);
    });
}

if (uploadForm && fileInput) {
    uploadForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const files = fileInput.files;
        if (files && files.length > 0) {
            Array.from(files).forEach((file) => {
                const reader = new FileReader();
                reader.onload = (loadEvent) => {
                    galleryItems.push({
                        url: loadEvent.target.result,
                        type: file.type || "application/octet-stream",
                        alt: file.name,
                        caption: file.name
                    });
                    renderGallery(getFilteredItems());
                };
                reader.readAsDataURL(file);
            });
        }
    });
}

if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
        if (selectedItems.size === 0) return;
        galleryItems = galleryItems.filter((item) => !selectedItems.has(item));
        selectedItems.clear();
        renderGallery(getFilteredItems());
    });
}

if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
        selectedItems.forEach((item) => {
            const link = document.createElement("a");
            link.href = item.url;
            link.download = item.alt || item.url.split("/").pop() || "gallery-media";
            link.click();
        });
    });
}
