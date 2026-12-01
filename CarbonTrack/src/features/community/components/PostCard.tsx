"use client";

import { useRef, useState } from "react";
import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane, FaRegPaperPlane } from "react-icons/fa6";
import Badge from "@/components/ui/Badge";
import AvatarGroup from "@/components/ui/AvatarGroup";
import { timeAgo } from "@/utils/date";
import { useI18n } from "@/i18n/I18nProvider";
import type { Post } from "../types";
import AuthorAvatar from "./AuthorAvatar";
import PostMenu from "./PostMenu";
import PostCaption from "./PostCaption";
import PostComments from "./PostComments";
import { ImageCarousel, TextPostCard } from "./PostMedia";
import LikersModal from "./LikersModal";
import type { LikersTarget } from "../hooks/useLikers";

/** "Liked by You and 4 others" / "Liked by Lan" */
function LikedBy({ post, onOpen }: { post: Post; onOpen: () => void }) {
  const { t } = useI18n();
  if (post.likeCount === 0) return <p className="m-0 text-muted text-[0.85rem]">{t("community.beFirstLike")}</p>;
  const first = post.likedByMe ? t("community.likedByYou") : post.recentLikers[0]?.name;
  const others = post.likeCount - 1;
  return (
    <button
      onClick={onOpen}
      title={t("community.seeLikers")}
      className="flex items-center gap-2 text-[0.88rem] text-ink text-left hover:opacity-80"
    >
      <AvatarGroup people={post.recentLikers} max={3} size="xs" />
      {first ? (
        <span>
          {t("community.likedBy")}
          <b>{first}</b>
          {others > 0 && (
            <>
              {t("community.and")}
              <b>{t(others > 1 ? "community.otherMany" : "community.otherOne", { n: others.toLocaleString() })}</b>
            </>
          )}
          {t("community.likedBySuffix")}
        </span>
      ) : (
        <b>{t("community.likesCount", { n: post.likeCount.toLocaleString() })}</b>
      )}
    </button>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} className="p-1.5 -m-1.5 text-ink hover:text-muted transition-colors">
      {children}
    </button>
  );
}

/** 1 bài đăng kiểu Instagram. */
export default function PostCard({
  post,
  meId,
  highlighted,
  onLike,
  onShare,
  onDelete,
  onHide,
  onCommentCountChange,
}: {
  post: Post;
  meId: string;
  highlighted: boolean;
  onLike: () => void;
  onShare: () => void;
  onDelete: () => void;
  onHide: () => void;
  onCommentCountChange: (delta: number) => void;
}) {
  const { t, locale } = useI18n();
  const commentInput = useRef<HTMLInputElement>(null);
  const [bounce, setBounce] = useState(0);
  const [likers, setLikers] = useState<LikersTarget | null>(null);
  const isMine = post.author.id === meId;
  const hasImages = post.imageUrls.length > 0;

  const like = () => {
    setBounce((b) => b + 1);
    onLike();
  };

  return (
    <article className={`bg-surface rounded-2xl shadow-card overflow-hidden ${highlighted ? "ring-2 ring-brand-400" : ""}`}>
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3">
        <AuthorAvatar author={post.author} size="sm" />
        <div className="flex-1 min-w-0 flex items-baseline gap-1.5">
          <span className="text-ink font-semibold text-[0.9rem] truncate">{post.author.name}</span>
          {isMine && <span className="text-muted text-xs">{t("community.youTag")}</span>}
          <span className="text-muted text-xs whitespace-nowrap">• {timeAgo(post.createdAt, t, locale)}</span>
        </div>
        {highlighted && (
          <Badge tone="brand" size="sm">
            {t("community.shared")}
          </Badge>
        )}
        <PostMenu canDelete={post.canDelete} canHide={!isMine} onDelete={onDelete} onHide={onHide} />
      </header>

      {/* Media: ảnh hoặc thẻ gradient cho bài chỉ có chữ */}
      {hasImages ? (
        <ImageCarousel urls={post.imageUrls} liked={post.likedByMe} onLike={like} />
      ) : (
        <TextPostCard content={post.content} liked={post.likedByMe} onLike={like} />
      )}

      <div className="px-4 pt-3 pb-4 flex flex-col gap-2.5">
        {/* Actions */}
        <div className="flex items-center gap-4">
          <IconBtn label={post.likedByMe ? t("community.unlike") : t("community.like")} onClick={like}>
            <span key={bounce} className="block" style={bounce ? { animation: "like-bounce 0.3s ease-out" } : undefined}>
              {post.likedByMe ? <FaHeart size={22} className="text-rose-500" /> : <FaRegHeart size={22} />}
            </span>
          </IconBtn>
          <IconBtn label={t("community.comment")} onClick={() => commentInput.current?.focus()}>
            <FaRegComment size={21} />
          </IconBtn>
          {/* chỉ share được bài của người khác */}
          {!isMine && (
            <IconBtn label={t("community.share")} onClick={onShare}>
              {/* đã share thì icon đặc màu xanh */}
              {post.sharedByMe ? <FaPaperPlane size={20} className="text-brand-500" /> : <FaRegPaperPlane size={20} />}
            </IconBtn>
          )}
          {post.shareCount > 0 && (
            <button
              onClick={() => setLikers({ kind: "shares", id: post.id })}
              className="ml-auto text-muted text-xs hover:text-ink hover:underline"
              title={t("community.seeSharers")}
            >
              {t(post.shareCount > 1 ? "community.shareMany" : "community.shareOne", { n: post.shareCount })}
            </button>
          )}
        </div>

        <LikedBy post={post} onOpen={() => setLikers({ kind: "post", id: post.id })} />

        {/* Caption (bài chữ đã hiện trong thẻ gradient) */}
        {hasImages && <PostCaption author={post.author.name} content={post.content} />}

        <PostComments
          ref={commentInput}
          postId={post.id}
          total={post.commentCount}
          preview={post.previewComments ?? []}
          onCountChange={onCommentCountChange}
        />
      </div>
      <LikersModal target={likers} onClose={() => setLikers(null)} />
    </article>
  );
}
