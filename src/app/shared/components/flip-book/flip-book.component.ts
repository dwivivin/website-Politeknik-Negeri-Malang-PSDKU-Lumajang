import {
  Component,
  ElementRef,
  ViewChild,
  ChangeDetectorRef,
  Inject,
  PLATFORM_ID,
  OnInit,
  AfterViewInit,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { observeElement } from '../../utils/observer-utils';
import { fadeSlideUp } from '../../animations/custom-animations';
import { getDocument, GlobalWorkerOptions, version } from 'pdfjs-dist/legacy/build/pdf.mjs';

interface BookSheet {
  image: string;
  loaded: boolean;
}

@Component({
  selector: 'app-flip-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flip-book.component.html',
  styleUrls: ['./flip-book.component.css'],
  animations: [fadeSlideUp],
})
export class FlipBookComponent implements OnInit, AfterViewInit, OnChanges {
  @ViewChild('bookSectionRef') bookSectionRef!: ElementRef;

  @Input() pdfUrl: string | null = null;
  @Input() modulePages: string[] = [];
  @Input() courseName: string = 'Dokumen RPS';
  @Input() courseCode: string = '';

  bookSheets: BookSheet[] = [];
  virtualIndex = 0;
  zoomLevel = 1;
  zoomStep = 0.2;
  animState = { bookSection: 'hidden' };
  isProcessingPdf = false;
  touchStartX = 0;
  touchEndX = 0;

  private isBrowser: boolean;
  private flipAudio = new Audio();

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.flipAudio.src = '/assets/sound/page_flip.mp3';
      this.flipAudio.load();
      GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${version}/legacy/build/pdf.worker.mjs`;
    }
  }

  get currentSheetIndex(): number {
    return this.bookSheets.length ? this.virtualIndex % this.bookSheets.length : 0;
  }

  ngOnInit() {
    this.initBook();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['pdfUrl'] && this.pdfUrl) {
      this.processPdfToImages(this.pdfUrl);
    } else if (changes['modulePages'] && !changes['modulePages'].firstChange && !this.pdfUrl) {
      this.initBook();
    }
  }

  async processPdfToImages(url: string) {
    if (!this.isBrowser) return;

    this.isProcessingPdf = true;
    this.cdr.detectChanges();

    try {
      const loadingTask = getDocument({ url });
      const pdf = await loadingTask.promise;
      const totalPages = pdf.numPages;
      const extractedImages: string[] = [];

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 2.0 });

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        if (!context) continue;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
          canvas: canvas,
        };

        await page.render(renderContext).promise;

        let imageUrl = canvas.toDataURL('image/avif', 0.8);
        if (imageUrl.startsWith('data:image/png')) {
          imageUrl = canvas.toDataURL('image/webp', 0.8);
        }

        extractedImages.push(imageUrl);
      }

      this.modulePages = extractedImages;
      this.initBook();
    } catch (error) {
      console.error(error);
    } finally {
      this.isProcessingPdf = false;
      this.cdr.detectChanges();
    }
  }

  initBook() {
    this.bookSheets = [];
    this.virtualIndex = 0;
    this.zoomLevel = 1;

    this.bookSheets.push({ image: 'COVER', loaded: true });
    this.bookSheets.push({ image: 'INSIDE_COVER', loaded: true });

    if (this.modulePages && this.modulePages.length > 0) {
      for (let i = 0; i < this.modulePages.length; i++) {
        this.bookSheets.push({ image: this.modulePages[i], loaded: false });
      }
    }
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    observeElement(this.bookSectionRef, () => {
      this.animState.bookSection = 'visible';
      this.cdr.detectChanges();
    });
  }

  isActive(i: number): boolean {
    if (this.bookSheets.length === 0) return false;
    return i === this.currentSheetIndex;
  }

  isPeeking(i: number): boolean {
    if (this.bookSheets.length === 0) return false;
    return i === (this.virtualIndex + 1) % this.bookSheets.length;
  }

  isBehind(i: number): boolean {
    const L = this.bookSheets.length;
    if (L <= 1) return false;

    let maxBehind = L - 2;
    if (L > 3) maxBehind = L - 3;

    for (let v = this.virtualIndex - 1; v >= Math.max(0, this.virtualIndex - maxBehind); v--) {
      if (v % L === i) return true;
    }
    return false;
  }

  getZIndex(i: number): number {
    if (this.isActive(i)) return 1000;

    const L = this.bookSheets.length;
    if (L === 0) return 0;

    if (this.isBehind(i)) {
      let maxBehind = L - 2;
      if (L > 3) maxBehind = L - 3;
      for (let v = this.virtualIndex - 1; v >= Math.max(0, this.virtualIndex - maxBehind); v--) {
        if (v % L === i) {
          return 100 - (this.virtualIndex - v);
        }
      }
    } else {
      for (let v = this.virtualIndex + 1; v <= this.virtualIndex + L; v++) {
        if (v % L === i) {
          return 100 - (v - this.virtualIndex);
        }
      }
    }
    return 0;
  }

  onPageClick(clickedIndex: number) {
    if (this.isActive(clickedIndex)) {
      this.flipPage('next');
    } else if (this.isBehind(clickedIndex)) {
      this.goToPage(clickedIndex);
    }
  }

  goToPage(targetIndex: number) {
    if (targetIndex < 0 || targetIndex >= this.bookSheets.length) return;

    const activeIdx = this.currentSheetIndex;
    if (activeIdx === targetIndex) return;

    const diff = (activeIdx - targetIndex + this.bookSheets.length) % this.bookSheets.length;

    if (this.virtualIndex - diff >= 0) {
      this.virtualIndex -= diff;
      this.cdr.detectChanges();
      this.playFlipSound();
    }
  }

  flipPage(direction: 'next' | 'prev') {
    let changed = false;

    if (direction === 'next') {
      this.virtualIndex++;
      changed = true;
    } else if (direction === 'prev') {
      if (this.virtualIndex > 0) {
        this.virtualIndex--;
        changed = true;
      }
    }

    if (changed) {
      this.cdr.detectChanges();
      this.playFlipSound();
    }
  }

  playFlipSound() {
    if (this.isBrowser) {
      this.flipAudio.currentTime = 0;
      this.flipAudio.play().catch(() => {});
    }
  }

  isSheetVisible(index: number): boolean {
    return index <= this.currentSheetIndex + 1 || index === this.bookSheets.length - 1;
  }

  getThicknessVars() {
    const maxThickness = 12;
    const total = this.bookSheets.length || 1;
    const progress = (this.currentSheetIndex / total) * maxThickness;

    return {
      '--stack-progress': `${progress}px`,
      '--total-pages': total,
    };
  }

  zoomIn() {
    if (this.zoomLevel < 2.5) {
      this.zoomLevel += this.zoomStep;
      this.cdr.detectChanges();
    }
  }

  zoomOut() {
    if (this.zoomLevel > 0.5) {
      this.zoomLevel -= this.zoomStep;
      this.cdr.detectChanges();
    }
  }

  resetZoom() {
    this.zoomLevel = 1;
    this.cdr.detectChanges();
  }

  onImageLoad(sheetIndex: number) {
    this.bookSheets[sheetIndex].loaded = true;
    this.cdr.detectChanges();
  }

  get currentPageDisplay(): string {
    if (this.currentSheetIndex === 0) {
      return 'Cover';
    } else if (this.currentSheetIndex === 1) {
      return 'Inside Cover';
    } else {
      return `Halaman ${this.currentSheetIndex - 1}`;
    }
  }

  get formattedCourseName() {
    if (!this.courseName) return { main: 'DOKUMEN', highlight: 'RPS' };
    const parts = this.courseName.split(' ');
    if (parts.length === 1) return { main: parts[0].toUpperCase(), highlight: '' };
    const highlight = parts.pop() || '';
    const main = parts.join(' ').toUpperCase();
    return { main, highlight: highlight.toUpperCase() };
  }

  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  handleSwipe() {
    const swipeThreshold = 50;

    if (this.touchEndX < this.touchStartX - swipeThreshold) {
      this.flipPage('next');
    }

    if (this.touchEndX > this.touchStartX + swipeThreshold) {
      this.flipPage('prev');
    }
  }
}
