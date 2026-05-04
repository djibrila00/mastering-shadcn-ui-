import { notFound } from "next/navigation";
import { getChapterById, getAllChapterIds, chapters } from "@/lib/content";
import { ContentRenderer } from "@/components/ContentRenderer";
import { Chatbox } from "@/components/Chatbox";
import { SmoothScrollLink } from "@/components/SmoothScrollLink";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChapterPageProps {
  params: Promise<{ chapter: string }>;
}

export async function generateStaticParams() {
  return chapters.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps) {
  const { chapter } = await params;
  const chapterData = getChapterById(chapter);

  if (!chapterData) {
    return { title: "Not Found" };
  }

  return {
    title: `${chapterData.title} - Mastering Shadcn Studio`,
    description: chapterData.description,
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { chapter } = await params;
  const chapterData = getChapterById(chapter);

  if (!chapterData) {
    notFound();
  }

  return (
    <div className="flex min-h-screen">
      {/* Main Content */}
      <div className="flex-1">
        <article className="max-w-4xl">
          <ContentRenderer chapter={chapterData} />
        </article>

        {/* Chapter Navigation */}
        <nav className="mt-16 pt-8 border-t">
          <ChapterNav currentChapter={chapter} />
        </nav>
      </div>

      {/* Sidebar with Section Links */}
      <aside className="hidden xl:block w-64 pl-8">
        <div className="sticky top-8">
          <h3 className="text-sm font-semibold mb-4">In questo capitolo</h3>
          <ScrollArea className="h-[calc(100vh-200px)]">
            <ul className="space-y-2">
              {chapterData.sections.map((section) => (
                <li key={section.id}>
                  <SmoothScrollLink
                    href={`#${section.id}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors block py-1 cursor-pointer"
                  >
                    {section.title}
                  </SmoothScrollLink>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      </aside>

      {/* Context-aware Chatbox */}
      <Chatbox currentChapter={chapterData.title} />
    </div>
  );
}

// Chapter Navigation Component
function ChapterNav({ currentChapter }: { currentChapter: string }) {
  const allChapters = getAllChapterIds();
  const currentIndex = allChapters.indexOf(currentChapter);

  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex < allChapters.length - 1
      ? allChapters[currentIndex + 1]
      : null;

  const prevData = prevChapter ? getChapterById(prevChapter) : null;
  const nextData = nextChapter ? getChapterById(nextChapter) : null;

  return (
    <div className="flex items-center justify-between">
      {prevData ? (
        <a href={`/${prevChapter}`} className="group flex flex-col items-start">
          <span className="text-sm text-muted-foreground mb-1">
            ← Capitolo precedente
          </span>
          <span className="text-lg font-medium group-hover:text-primary transition-colors">
            {prevData.title}
          </span>
        </a>
      ) : (
        <div />
      )}

      {nextData ? (
        <a
          href={`/${nextChapter}`}
          className="group flex flex-col items-end text-right"
        >
          <span className="text-sm text-muted-foreground mb-1">
            Capitolo successivo →
          </span>
          <span className="text-lg font-medium group-hover:text-primary transition-colors">
            {nextData.title}
          </span>
        </a>
      ) : (
        <div />
      )}
    </div>
  );
}
