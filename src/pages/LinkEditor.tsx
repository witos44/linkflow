import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import RichTextEditor from '@/components/editor/RichTextEditor';
import LinkPreview from '@/components/editor/LinkPreview';
import AIAssistant from '@/components/editor/AIAssistant';
import { 
  Save, 
  Eye, 
  Link as LinkIcon, 
  Zap, 
  Settings, 
  BarChart3,
  Globe,
  Smartphone,
  Monitor,
  Copy
} from 'lucide-react';

export default function LinkEditor() {
  const [linkData, setLinkData] = useState({
    title: '',
    description: '',
    url: '',
    shortUrl: '',
    content: '',
    tags: [],
    enableTracking: true,
    enablePreview: true,
    customDomain: false
  });

  const [previewMode, setPreviewMode] = useState('desktop');

  const handleSave = () => {
    // Save logic here
    console.log('Saving link:', linkData);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Link Editor</h1>
          <p className="text-muted-foreground">Create and customize your affiliate content</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Save className="h-4 w-4 mr-2" />
            Save Link
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="space-y-6">
              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LinkIcon className="h-5 w-5 mr-2" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter your link title..."
                      value={linkData.title}
                      onChange={(e) => setLinkData({...linkData, title: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of your content..."
                      value={linkData.description}
                      onChange={(e) => setLinkData({...linkData, description: e.target.value})}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="url">Original URL</Label>
                      <Input
                        id="url"
                        placeholder="https://example.com/product"
                        value={linkData.url}
                        onChange={(e) => setLinkData({...linkData, url: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shortUrl">Custom Short URL (Optional)</Label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-sm text-muted-foreground">
                          lnk.flo/
                        </span>
                        <Input
                          id="shortUrl"
                          placeholder="my-custom-link"
                          className="rounded-l-none"
                          value={linkData.shortUrl}
                          onChange={(e) => setLinkData({...linkData, shortUrl: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Rich Text Editor */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Zap className="h-5 w-5 mr-2" />
                      Content Editor
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      AI Powered
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Create compelling content with our AI-enhanced rich text editor
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RichTextEditor
                    value={linkData.content}
                    onChange={(content) => setLinkData({...linkData, content})}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Link Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Tracking</Label>
                      <p className="text-sm text-muted-foreground">Track clicks and conversions</p>
                    </div>
                    <Switch
                      checked={linkData.enableTracking}
                      onCheckedChange={(checked) => setLinkData({...linkData, enableTracking: checked})}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Rich Link Preview</Label>
                      <p className="text-sm text-muted-foreground">Show preview with image and description</p>
                    </div>
                    <Switch
                      checked={linkData.enablePreview}
                      onCheckedChange={(checked) => setLinkData({...linkData, enablePreview: checked})}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Custom Domain</Label>
                      <p className="text-sm text-muted-foreground">Use your own domain for branded links</p>
                    </div>
                    <Switch
                      checked={linkData.customDomain}
                      onCheckedChange={(checked) => setLinkData({...linkData, customDomain: checked})}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Analytics Preview
                  </CardTitle>
                  <CardDescription>
                    Performance metrics will appear here after publishing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Analytics data will be available after your link goes live</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* AI Assistant */}
          <AIAssistant />

          {/* Link Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant={previewMode === 'desktop' ? 'default' : 'ghost'}
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => setPreviewMode('desktop')}
                  >
                    <Monitor className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={previewMode === 'mobile' ? 'default' : 'ghost'}
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => setPreviewMode('mobile')}
                  >
                    <Smartphone className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LinkPreview data={linkData} mode={previewMode} />
            </CardContent>
          </Card>

          {/* Generated Short URL */}
          {linkData.title && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <Globe className="h-4 w-4 mr-2" />
                  Generated Link
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <code className="text-sm">lnk.flo/{linkData.shortUrl || 'auto-generated'}</code>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Your shortened link will be automatically generated when you save.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}