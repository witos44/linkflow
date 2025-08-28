import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Eye } from 'lucide-react';

interface LinkPreviewProps {
  data: {
    title: string;
    description: string;
    url: string;
  };
  mode: 'desktop' | 'mobile';
}

export default function LinkPreview({ data, mode }: LinkPreviewProps) {
  if (!data.title && !data.description) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Eye className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Preview will appear as you add content</p>
      </div>
    );
  }

  return (
    <div className={`${mode === 'mobile' ? 'max-w-sm' : 'w-full'} mx-auto`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        {/* Preview Image Placeholder */}
        <div className="h-32 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <ExternalLink className="h-8 w-8 text-white opacity-80" />
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold text-sm mb-2 line-clamp-2">
            {data.title || 'Your Link Title'}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
            {data.description || 'Your link description will appear here...'}
          </p>
          <div className="flex items-center text-xs text-muted-foreground">
            <ExternalLink className="h-3 w-3 mr-1" />
            <span className="truncate">
              {data.url || 'example.com'}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}