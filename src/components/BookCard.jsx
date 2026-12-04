import {
  ArrowLeft,
  ArrowRight,
  Edit3,
  GripVertical,
  MessageSquareQuote,
  Star,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, KANBAN_COLUMNS } from '../constants/bookConstants';
import BookCover from './BookCover';

export default function BookCard({
  book,
  onMoveStatus,
  onQuickProgress,
  onOpenDetail,
  onEditBook,
  onDeleteBook,
  onDragStart,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const category = CATEGORIES[book.category] || CATEGORIES.literature;
  const pct =
    book.totalPages > 0
      ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100))
      : 0;

  const currentColIdx = KANBAN_COLUMNS.findIndex((c) => c.id === book.status);
  const targetColumns = KANBAN_COLUMNS.filter((c) => c.id !== book.status);

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, book.id)}
      className="group catalog-card rounded-xl p-3.5 hover:border-border-brass/70 transition-all space-y-3 relative overflow-hidden"
    >
      {/* Okunuyor kartlarında üstten sarkan kurdele ayraç */}
      {book.status === 'reading' && (
        <div
          className="ribbon-bookmark absolute top-0 right-16 w-3.5 h-6 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Üst Satır: 3B Kapak + Temel Bilgiler */}
      <div className="flex gap-3.5 items-start">
        <button
          type="button"
          onClick={() => onOpenDetail(book)}
          className="cursor-pointer focus:outline-none"
          title="Kitap detaylarını ve alıntıları aç"
        >
          <BookCover book={book} size="md" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1.5">
            <span
              className={`inline-block px-2 py-0.5 rounded border text-[10px] font-medium ${category.badgeClass}`}
            >
              {category.label}
            </span>

            <div className="flex items-center gap-0.5 shrink-0">
              {onEditBook && (
                <button
                  type="button"
                  onClick={() => onEditBook(book)}
                  title="Kitabı düzenle"
                  aria-label={`${book.title} kitabını düzenle`}
                  className="p-1 rounded text-text-secondary hover:text-text-primary hover:bg-bg-secondary/70 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              )}
              {onDeleteBook && (
                <button
                  type="button"
                  onClick={() => setConfirmDelete((v) => !v)}
                  title="Kitabı sil"
                  aria-label={`${book.title} kitabını sil`}
                  className="p-1 rounded text-text-secondary hover:text-danger hover:bg-danger/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <span
                className="p-0.5 text-text-secondary/50 group-hover:text-text-secondary cursor-grab active:cursor-grabbing"
                title="Sütunlar arasında sürükleyip bırakabilirsiniz"
              >
                <GripVertical className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(book)}
            className="text-left block w-full mt-1.5 cursor-pointer group/title"
          >
            <h4 className="font-display text-[17px] font-semibold text-text-primary leading-snug line-clamp-2 group-hover/title:text-accent-primary transition-colors">
              {book.title}
            </h4>
          </button>

          <p className="text-xs text-text-secondary truncate mt-0.5">{book.author}</p>

          <div className="mt-2 flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-text-secondary tabular-nums">
            <span>{book.totalPages} syf</span>
            {book.publishedYear && <span>· {book.publishedYear}</span>}
            {book.quotes?.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenDetail(book)}
                className="inline-flex items-center gap-1 text-accent-warm hover:underline cursor-pointer"
              >
                <MessageSquareQuote className="w-3 h-3" />
                {book.quotes.length} alıntı
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Inline Silme Onayı */}
      {confirmDelete && (
        <div className="rounded-lg border border-danger/35 bg-danger/10 px-3 py-2 flex items-center justify-between gap-2 text-xs">
          <span className="text-danger font-medium">Bu kitap silinsin mi?</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onDeleteBook(book.id);
                setConfirmDelete(false);
              }}
              className="px-2.5 py-1 rounded bg-danger text-white text-[11px] font-semibold cursor-pointer"
            >
              Sil
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-2 py-1 rounded border border-border-subtle bg-bg-card text-text-secondary hover:text-text-primary text-[11px] cursor-pointer"
            >
              İptal
            </button>
          </div>
        </div>
      )}

      {/* Okuma İlerlemesi (Okunuyor) */}
      {book.status === 'reading' && (
        <div className="rounded-lg border border-border-subtle bg-bg-primary/80 px-3 py-2 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span className="text-text-secondary">
              Sayfa <strong className="text-text-primary">{book.currentPage}</strong> /{' '}
              {book.totalPages}
            </span>
            <span className="font-semibold text-accent-amber">%{pct}</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-bg-secondary overflow-hidden">
            <div
              className="h-full bg-accent-amber transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => onQuickProgress(book.id, book.currentPage + 15)}
              className="text-[11px] font-mono font-medium text-accent-primary hover:underline cursor-pointer"
            >
              +15 sayfa ilerle
            </button>
            <button
              type="button"
              onClick={() => onOpenDetail(book)}
              className="text-[11px] text-text-secondary hover:text-text-primary cursor-pointer"
            >
              Not / Sayfa Gir
            </button>
          </div>
        </div>
      )}

      {/* Yıldız Puanı (Bitti) */}
      {book.status === 'completed' && (
        <div className="flex items-center justify-between text-xs pt-0.5">
          <div className="flex items-center gap-0.5" aria-label={`Puan: ${book.rating} / 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= (book.rating || 0)
                    ? 'fill-accent-amber text-accent-amber'
                    : 'text-border-subtle'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpenDetail(book)}
            className="text-[11px] font-medium text-accent-primary hover:underline cursor-pointer"
          >
            Detay &amp; Alıntı Ekle
          </button>
        </div>
      )}

      {/* Durum Değiştirme Butonları (Diğer iki sütunun ikisine de tek tık geçiş) */}
      <div className="pt-2.5 border-t border-border-subtle/80 flex flex-wrap items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={() => onOpenDetail(book)}
          className="px-2 py-1 rounded-md border border-border-subtle bg-bg-primary hover:bg-bg-secondary text-[11px] font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
        >
          Detay
        </button>

        <div className="flex items-center gap-1.5 ml-auto">
          {targetColumns.map((col) => {
            const targetIdx = KANBAN_COLUMNS.findIndex((c) => c.id === col.id);
            const isForward = targetIdx > currentColIdx;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => onMoveStatus(book.id, col.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] transition-colors cursor-pointer ${
                  isForward
                    ? 'border-accent-primary/35 bg-accent-primary-soft text-accent-primary font-semibold hover:opacity-90'
                    : 'border-border-subtle bg-bg-primary hover:bg-bg-secondary text-text-secondary hover:text-text-primary font-medium'
                }`}
              >
                {!isForward && <ArrowLeft className="w-3 h-3" />}
                <span>{col.label}</span>
                {isForward && <ArrowRight className="w-3 h-3" />}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
