import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge'; 
import { CreateBlog } from '@/components/CreateBlog';

export default function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  const { data: blogs, isLoading, isError } = useQuery({
    queryKey: ['blogs'],
    queryFn: api.getBlogs,
  });

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background flex-col md:flex-row">
      
      <aside className="w-full md:w-[350px] lg:w-[400px] border-r flex flex-col bg-white">
        <div className="p-4 flex justify-between items-center bg-slate-50/50">
          <h1 className="font-bold text-xl tracking-tight text-slate-900">CA Monk Blogs</h1>
          <CreateBlog />
        </div>
        
        <Separator />

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {isLoading && (
              <>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="p-4 border rounded-xl space-y-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-[90%]" />
                  </div>
                ))}
              </>
            )}

            {isError && (
              <div className="text-center p-8 text-red-500">
                <p>Failed to load blogs.</p>
                <p className="text-sm">Make sure JSON Server is running.</p>
              </div>
            )}

            {blogs?.map((blog) => (
              <div 
                key={blog.id}
                onClick={() => setSelectedBlogId(blog.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
                  selectedBlogId === blog.id 
                    ? 'bg-slate-900 text-white border-slate-900' 
                    : 'bg-card hover:border-slate-400'
                }`}
              >
                <div className="flex gap-2 mb-2">
                  {blog.category.map(cat => (
                    <span key={cat} className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      selectedBlogId === blog.id ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {cat}
                    </span>
                  ))}
                </div>
                <h3 className="font-semibold leading-tight mb-1">{blog.title}</h3>
                <p className={`text-xs line-clamp-2 ${
                  selectedBlogId === blog.id ? 'text-slate-300' : 'text-muted-foreground'
                }`}>
                  {blog.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </aside>

      <main className="flex-1 overflow-y-auto bg-slate-50/30">
        {selectedBlogId ? (
          <BlogDetailView id={selectedBlogId} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
               📖
            </div>
            <p className="text-sm font-medium">Select a blog from the list to start reading</p>
          </div>
        )}
      </main>
    </div>
  );
}

function BlogDetailView({ id }: { id: number }) {
  const { data: blog, isLoading, isError } = useQuery({
    queryKey: ['blogs', id],
    queryFn: () => api.getBlogById(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-6 space-y-6">
        <Skeleton className="h-[300px] w-full rounded-xl" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  if (isError || !blog) return <div className="p-8 text-center text-red-500">Error loading blog content.</div>;

  return (
    <article className="max-w-3xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative h-[350px] w-full mb-8 rounded-2xl overflow-hidden shadow-lg">
        <img 
          src={blog.coverImage} 
          alt={blog.title} 
          className="object-cover w-full h-full"
        />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex gap-2">
          {blog.category.map(cat => (
            <Badge key={cat} variant="outline" className="bg-white">{cat}</Badge>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">
          {new Date(blog.date).toLocaleDateString('en-US', { 
            month: 'long', day: 'numeric', year: 'numeric' 
          })}
        </span>
      </div>

      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight text-slate-900">
        {blog.title}
      </h1>
      
      <div className="prose prose-slate max-w-none">
        <p className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left">
          {blog.content}
        </p>
      </div>
    </article>
  );
}