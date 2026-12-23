import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';
import { Button as HeroButton, Card, Chip } from '@heroui/react';
import {
  BookOpen,
  RotateCcw,
  ArrowRight,
  MoveHorizontal,
  AlertCircle,
  X,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const SPINE_PALETTE = [
  '#1B3B2B',
  '#6E2E2E',
  '#274059',
  '#7A542E',
  '#3B4D36',
  '#4A324B',
  '#2D4A43',
  '#5C4033',
];

const FALLBACK_COVERS = [
  '/images/cover-1.jpg',
  '/images/cover-2.jpg',
  '/images/cover-3.jpg',
  '/images/cover-4.jpg',
];

function isWebGLSupported() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function createCoverCanvasTexture(book, bgColor, accentColor, isFaded, imageUrl) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');

  const drawOverlay = (img) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (img) {
      ctx.save();
      ctx.globalAlpha = isFaded ? 0.55 : 0.92;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Subtle dark gradient for title legibility
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, 'rgba(18, 40, 29, 0.55)');
      grad.addColorStop(0.5, 'rgba(18, 40, 29, 0.25)');
      grad.addColorStop(1, 'rgba(18, 40, 29, 0.88)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Gold border frame
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.globalAlpha = isFaded ? 0.45 : 0.85;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    // Genre label at top
    ctx.fillStyle = accentColor;
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(book.genre.toUpperCase(), canvas.width / 2, 42);

    // Book title near bottom
    ctx.fillStyle = '#F6F1E7';
    ctx.globalAlpha = isFaded ? 0.75 : 1;
    ctx.font = '600 22px "Playfair Display", Georgia, serif';
    const words = book.title.split(' ');
    const lines = [];
    let current = '';
    words.forEach((w) => {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > canvas.width - 48) {
        if (current) lines.push(current);
        current = w;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);

    const visibleLines = lines.slice(0, 3);
    const startY = canvas.height - 48 - (visibleLines.length - 1) * 26;
    visibleLines.forEach((line, i) => {
      ctx.fillText(line, canvas.width / 2, startY + i * 26);
    });

    // Author
    ctx.fillStyle = '#F6F1E7';
    ctx.globalAlpha = 0.85;
    ctx.font = '400 13px "Inter", sans-serif';
    ctx.fillText(book.author, canvas.width / 2, canvas.height - 24);
  };

  drawOverlay(null);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  if (imageUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      drawOverlay(img);
      texture.needsUpdate = true;
    };
    img.src = imageUrl;
  }

  return texture;
}

function createWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#6E492A';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 65; i++) {
    const y = Math.random() * canvas.height;
    const h = 1 + Math.random() * 4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(42, 24, 10, 0.18)' : 'rgba(186, 138, 86, 0.12)';
    ctx.fillRect(0, y, canvas.width, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function ThreeBookshelf() {
  const { books, borrows, user, borrowBook, returnBook } = useLibrary();

  const containerRef = useRef(null);
  const [webglOk] = useState(() => isWebGLSupported());
  const [selectedBookId, setSelectedBookId] = useState(null);

  const selectedIdRef = useRef(null);
  selectedIdRef.current = selectedBookId;

  const selectedBook = books.find((b) => b.id === selectedBookId) || null;
  const activeBorrowForSelected = selectedBook
    ? borrows.find((br) => br.bookId === selectedBook.id && br.status !== 'Returned')
    : null;
  const alreadyBorrowedByUser = Boolean(
    user &&
      selectedBook &&
      borrows.some(
        (br) =>
          br.bookId === selectedBook.id &&
          br.studentId === user.id &&
          br.status !== 'Returned'
      )
  );

  useEffect(() => {
    if (!webglOk || !containerRef.current) return;
    const container = containerRef.current;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);

    // Soft reading-room lighting
    const ambientLight = new THREE.AmbientLight(0xfff6e5, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff3dc, 1.3);
    keyLight.position.set(3.5, 6, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const lampLight = new THREE.PointLight(0xffd993, 1.35, 16);
    lampLight.position.set(-2.5, 3.2, 4.5);
    scene.add(lampLight);

    const fillLight = new THREE.DirectionalLight(0xd7e7dc, 0.5);
    fillLight.position.set(-4, -1, 4);
    scene.add(fillLight);

    const shelfGroup = new THREE.Group();
    scene.add(shelfGroup);

    const disposables = [];
    const woodTex = createWoodTexture();
    disposables.push(woodTex);

    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      color: 0x3b2514,
      roughness: 0.82,
      metalness: 0.05,
    });
    disposables.push(woodMat, darkWoodMat);

    // Arrange books in vertical order (top-to-bottom shelves)
    // 3 columns per shelf row so all books stay visible and ordered top-to-bottom
    const cols = 3;
    const rowsCount = Math.max(1, Math.ceil(books.length / cols));
    const colSpacing = 1.45;
    const rowSpacing = 1.72;
    const shelfWidth = cols * colSpacing + 0.6;
    const shelfDepth = 0.85;
    const totalHeight = rowsCount * rowSpacing + 0.35;

    // Backboard
    const backGeo = new THREE.BoxGeometry(shelfWidth, totalHeight, 0.12);
    const backMesh = new THREE.Mesh(backGeo, darkWoodMat);
    backMesh.position.set(0, 0, -shelfDepth / 2 + 0.06);
    backMesh.receiveShadow = true;
    shelfGroup.add(backMesh);
    disposables.push(backGeo);

    // Left & right side panels
    const sideGeo = new THREE.BoxGeometry(0.16, totalHeight, shelfDepth);
    disposables.push(sideGeo);
    [-shelfWidth / 2 + 0.08, shelfWidth / 2 - 0.08].forEach((xPos) => {
      const side = new THREE.Mesh(sideGeo, woodMat);
      side.position.set(xPos, 0, 0);
      side.castShadow = true;
      side.receiveShadow = true;
      shelfGroup.add(side);
    });

    // Horizontal shelf planks from top to bottom
    const plankGeo = new THREE.BoxGeometry(shelfWidth, 0.12, shelfDepth + 0.08);
    disposables.push(plankGeo);

    const topY = totalHeight / 2 - 0.12;
    for (let r = 0; r <= rowsCount; r++) {
      const plankY = topY - r * rowSpacing;
      const plank = new THREE.Mesh(plankGeo, woodMat);
      plank.position.set(0, plankY, 0.02);
      plank.castShadow = true;
      plank.receiveShadow = true;
      shelfGroup.add(plank);
    }

    // Book meshes with front cover images in vertical order (column-major or row-by-row top-to-bottom)
    const bookMeshes = [];
    const pageMat = new THREE.MeshStandardMaterial({
      color: 0xf4ecd8,
      roughness: 0.9,
      transparent: true,
      opacity: 1,
    });
    const fadedPageMat = new THREE.MeshStandardMaterial({
      color: 0xd8d0be,
      roughness: 0.9,
      transparent: true,
      opacity: 0.45,
    });
    disposables.push(pageMat, fadedPageMat);

    const bookW = 0.98;
    const bookH = 1.38;
    const bookD = 0.2;

    books.forEach((book, idx) => {
      // Vertical order: fill top-to-bottom down each column, then next column
      const colIdx = Math.floor(idx / rowsCount);
      const rowIdx = idx % rowsCount;

      const isOnLoan =
        book.availableCopies === 0 ||
        borrows.some((br) => br.bookId === book.id && br.status !== 'Returned');

      const colorHex = SPINE_PALETTE[idx % SPINE_PALETTE.length];
      const accentHex = book.coverTheme?.accent || '#C89B4B';
      const coverUrl = book.coverImage || FALLBACK_COVERS[idx % FALLBACK_COVERS.length];
      const coverTex = createCoverCanvasTexture(book, colorHex, accentHex, isOnLoan, coverUrl);
      disposables.push(coverTex);

      const frontMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.5,
        metalness: 0.06,
        transparent: true,
        opacity: isOnLoan ? 0.46 : 1.0,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.65,
        transparent: true,
        opacity: isOnLoan ? 0.46 : 1.0,
      });
      disposables.push(frontMat, spineMat);

      const pMat = isOnLoan ? fadedPageMat : pageMat;

      // +x (pages), -x (spine), +y (top pages), -y (bottom), +z (front cover image!), -z (back)
      const materials = [
        pMat,
        spineMat,
        pMat,
        pMat,
        frontMat,
        spineMat,
      ];

      const geo = new THREE.BoxGeometry(bookW, bookH, bookD);
      disposables.push(geo);

      const mesh = new THREE.Mesh(geo, materials);
      const restX = -((cols - 1) * colSpacing) / 2 + colIdx * colSpacing;
      const shelfFloorY = topY - (rowIdx + 1) * rowSpacing + 0.06;
      const restY = shelfFloorY + bookH / 2;
      const restZ = 0.08;

      mesh.position.set(restX, restY, restZ);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = {
        bookId: book.id,
        restY,
        restZ,
      };

      shelfGroup.add(mesh);
      bookMeshes.push(mesh);
    });

    const updateCamera = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      const baseDist = Math.max(8.8, totalHeight * 1.45);
      camera.position.set(0, 0, w < 520 ? baseDist + 2.2 : baseDist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateCamera();

    const resizeObserver = new ResizeObserver(updateCamera);
    resizeObserver.observe(container);

    // Pointer interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    let isDragging = false;
    let dragStartX = 0;
    let dragStartRot = 0;
    let targetRotY = 0;
    let pointerTravel = 0;
    let hoveredBookId = null;

    const getHitBookId = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(bookMeshes, false);
      return hits.length > 0 ? hits[0].object.userData.bookId : null;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartRot = targetRotY;
      pointerTravel = 0;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        pointerTravel = Math.max(pointerTravel, Math.abs(dx));
        targetRotY = Math.max(-0.45, Math.min(0.45, dragStartRot + dx * 0.0045));
        return;
      }

      const hitId = getHitBookId(e.clientX, e.clientY);
      hoveredBookId = hitId;
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;

      if (pointerTravel < 6) {
        const hitId = getHitBookId(e.clientX, e.clientY);
        if (hitId) {
          setSelectedBookId((prev) => (prev === hitId ? null : hitId));
        }
      }
      renderer.domElement.style.cursor = hoveredBookId ? 'pointer' : 'grab';
    };

    const onPointerLeave = () => {
      isDragging = false;
      hoveredBookId = null;
      renderer.domElement.style.cursor = 'default';
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'pan-y';
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    const startTime = performance.now();
    const animate = (now) => {
      rafId = requestAnimationFrame(animate);

      const elapsed = (now - startTime) * 0.001;
      const idleSway = !isDragging && !prefersReducedMotion ? Math.sin(elapsed * 0.55) * 0.025 : 0;
      const lerpFactor = prefersReducedMotion ? 1 : 0.12;
      shelfGroup.rotation.y += (targetRotY + idleSway - shelfGroup.rotation.y) * lerpFactor;

      bookMeshes.forEach((mesh) => {
        const { bookId, restY, restZ } = mesh.userData;
        const isSelected = selectedIdRef.current === bookId;
        const isHovered = hoveredBookId === bookId;

        const targetZ = isSelected ? restZ + 0.58 : isHovered ? restZ + 0.16 : restZ;
        const targetY = isHovered && !isSelected ? restY + 0.05 : restY;

        mesh.position.z += (targetZ - mesh.position.z) * lerpFactor;
        mesh.position.y += (targetY - mesh.position.y) * lerpFactor;
      });

      renderer.render(scene, camera);
    };
    animate(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [webglOk, books, borrows]);

  if (!webglOk) {
    return (
      <div className="bg-[#FBF8F2] border border-[#1B3B2B]/15 rounded-2xl p-6 text-center space-y-3">
        <div className="w-11 h-11 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mx-auto">
          <AlertCircle className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
          3D Bookshelf Unavailable
        </h3>
        <p className="text-sm text-[#26231E]/75 max-w-md mx-auto">
          WebGL is not supported or is disabled in your browser. You can still browse, borrow, and manage all books across the rest of Evergreen Library.
        </p>
        <Link
          to="/books"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] underline"
        >
          Open Catalog <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* 3D Canvas */}
      <div
        className={`${
          selectedBook ? 'lg:col-span-8' : 'lg:col-span-12'
        } relative bg-[#1B3B2B] rounded-2xl border border-[#C89B4B]/35 overflow-hidden shadow-xl transition-all duration-300`}
      >
        <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-[#12281D]/85 border border-[#C89B4B]/35 text-[#F6F1E7] text-[11px] font-medium">
            {books.length} Volumes · Vertical Shelf Order
          </span>
          <div className="flex items-center gap-3 px-3 py-1 rounded-full bg-[#12281D]/85 border border-[#C89B4B]/35 text-[#F6F1E7] text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C89B4B]" /> Available
            </span>
            <span className="inline-flex items-center gap-1.5 opacity-70">
              <span className="w-2 h-2 rounded-full bg-[#F6F1E7]/50" /> On Loan (Faded)
            </span>
          </div>
        </div>

        <div
          ref={containerRef}
          className="w-full h-[460px] sm:h-[540px] lg:h-[600px]"
          aria-label="Interactive 3D wooden bookshelf showing book cover images in vertical order. Drag left or right to turn, click a book to inspect."
        />

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none px-3.5 py-1.5 rounded-full bg-[#12281D]/90 border border-[#C89B4B]/40 text-[#F6F1E7] text-[11px] flex items-center gap-2 whitespace-nowrap shadow-md">
          <MoveHorizontal className="w-3.5 h-3.5 text-[#C89B4B]" aria-hidden="true" />
          <span>Drag to turn shelf · Click any cover to inspect</span>
        </div>
      </div>

      {/* HeroUI Side Panel when a book is clicked */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            key={selectedBook.id}
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-4 flex"
          >
            <Card className="w-full bg-[#FBF8F2] border border-[#1B3B2B]/15 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <Chip
                    size="sm"
                    className="bg-[#12281D]/10 text-[#26231E] text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  >
                    {selectedBook.genre}
                  </Chip>
                  <button
                    type="button"
                    onClick={() => setSelectedBookId(null)}
                    aria-label="Close book panel"
                    className="p-1.5 rounded-lg text-[#26231E]/70 hover:bg-[#12281D]/10 hover:text-[#26231E] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#26231E] leading-snug">
                    {selectedBook.title}
                  </h3>
                  <p className="text-sm text-[#26231E]/80 mt-1">by {selectedBook.author}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Chip
                    size="sm"
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      selectedBook.availableCopies > 0
                        ? 'bg-[#12281D] text-[#F6F1E7]'
                        : 'bg-[#C89B4B]/30 text-[#26231E]'
                    }`}
                  >
                    {selectedBook.availableCopies > 0
                      ? `Available (${selectedBook.availableCopies}/${selectedBook.totalCopies})`
                      : 'On Loan (0 available)'}
                  </Chip>
                  {activeBorrowForSelected && (
                    <Chip
                      size="sm"
                      className="bg-[#C89B4B]/25 text-[#26231E] text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      Active Loan
                    </Chip>
                  )}
                </div>

                <p className="text-sm text-[#26231E]/85 leading-relaxed line-clamp-4">
                  {selectedBook.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#1B3B2B]/12 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <HeroButton
                    onPress={() => borrowBook(selectedBook.id)}
                    isDisabled={selectedBook.availableCopies <= 0 || alreadyBorrowedByUser}
                    className="bg-[#C89B4B] text-[#26231E] font-semibold text-sm py-2.5 px-4 rounded-lg inline-flex items-center justify-center gap-1.5 hover:bg-[#D4AB60] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <BookOpen className="w-4 h-4" />
                    Issue
                  </HeroButton>

                  <HeroButton
                    onPress={() =>
                      activeBorrowForSelected && returnBook(activeBorrowForSelected.id)
                    }
                    isDisabled={!activeBorrowForSelected}
                    className="bg-[#12281D] text-[#F6F1E7] font-semibold text-sm py-2.5 px-4 rounded-lg inline-flex items-center justify-center gap-1.5 hover:bg-[#1B3B2B] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <RotateCcw className="w-4 h-4 text-[#C89B4B]" />
                    Return
                  </HeroButton>
                </div>

                <Link
                  to={`/books/${selectedBook.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#26231E] hover:text-[#1B3B2B] py-1.5"
                >
                  <span>Open Full Book Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
