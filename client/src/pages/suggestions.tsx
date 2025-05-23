import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'wouter';
import { useLanguage } from '@/lib/i18n';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Star, 
  ThumbsUp, 
  MessageSquare, 
  Award
} from 'lucide-react';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Suggestion } from '@shared/schema';
import { Toast, useToast } from '@/hooks/use-toast';

// Define the suggestion form schema
const suggestionSchema = z.object({
  userId: z.number(),
  title: z.string().min(5, {
    message: "Title must be at least 5 characters",
  }),
  content: z.string().min(20, {
    message: "Content must be at least 20 characters",
  }),
  category: z.string().min(1, {
    message: "Please select a category",
  }),
  rating: z.number().min(1).max(5),
  imageUrl: z.string().nullable().optional(),
});

type SuggestionFormValues = z.infer<typeof suggestionSchema>;

export default function SuggestionsPage() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [ratingValue, setRatingValue] = useState(0);
  
  // Define the form for suggestion submission
  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      userId: 1, // Default user ID
      title: '',
      content: '',
      category: '',
      rating: 0,
      imageUrl: null,
    },
  });

  // Query to fetch featured suggestions
  const { data: featuredSuggestions, isLoading: isFeaturedLoading } = useQuery({
    queryKey: ['/api/suggestions', 'featured'],
    queryFn: async () => {
      const response = await fetch('/api/suggestions?featured=true');
      if (!response.ok) throw new Error('Failed to fetch featured suggestions');
      return response.json() as Promise<Suggestion[]>;
    },
  });

  // Query to fetch user suggestions
  const { data: userSuggestions, isLoading: isUserLoading } = useQuery({
    queryKey: ['/api/suggestions', 'user', 1], // User ID 1 for demo
    queryFn: async () => {
      const response = await fetch('/api/suggestions?userId=1'); // User ID 1 for demo
      if (!response.ok) throw new Error('Failed to fetch user suggestions');
      return response.json() as Promise<Suggestion[]>;
    },
  });

  // Mutation to create a new suggestion
  const createSuggestion = useMutation({
    mutationFn: async (data: SuggestionFormValues) => {
      const response = await apiRequest('/api/suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch suggestions
      queryClient.invalidateQueries({ queryKey: ['/api/suggestions'] });
      
      // Reset form and hide it
      form.reset();
      setShowForm(false);
      setRatingValue(0);
      
      // Show success toast
      toast({
        title: t('Suggestion Submitted'),
        description: t('Thank you for your feedback! Your suggestion has been submitted successfully.'),
        duration: 5000,
      });
    },
    onError: (error) => {
      toast({
        title: t('Error'),
        description: t('Failed to submit your suggestion. Please try again.'),
        variant: 'destructive',
        duration: 5000,
      });
    },
  });

  // Handle suggestion form submission
  const onSubmit = (data: SuggestionFormValues) => {
    createSuggestion.mutate({
      ...data,
      rating: ratingValue,
    });
  };

  // Render star rating component
  const StarRating = () => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => {
              setRatingValue(star);
              form.setValue('rating', star);
            }}
            className="focus:outline-none"
          >
            <Star
              className={`h-6 w-6 ${
                ratingValue >= star
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  // Render suggestion card
  const SuggestionCard = ({ suggestion }: { suggestion: Suggestion }) => {
    return (
      <Card className="mb-4">
        <CardContent className="pt-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold">{suggestion.title}</h3>
              <p className="text-sm text-muted-foreground">
                {suggestion.category} • {new Date(suggestion.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center">
              {suggestion.status === 'featured' && (
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full flex items-center mr-2">
                  <Award className="w-3 h-3 mr-1" />
                  {t('Featured')}
                </span>
              )}
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      suggestion.rating >= star
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="text-sm mb-4">{suggestion.content}</p>
          {suggestion.imageUrl && (
            <div className="rounded-md overflow-hidden mb-4">
              <img 
                src={suggestion.imageUrl} 
                alt={suggestion.title} 
                className="w-full h-48 object-cover"
              />
            </div>
          )}
          <div className="flex justify-end space-x-2">
            <Button variant="ghost" size="sm" className="text-xs">
              <ThumbsUp className="h-3 w-3 mr-1" />
              {t('Helpful')}
            </Button>
            <Button variant="ghost" size="sm" className="text-xs">
              <MessageSquare className="h-3 w-3 mr-1" />
              {t('Comment')}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold">{t('Traveler Suggestions')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('Share your experience and help us improve Victoria Falls for future travelers')}
          </p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)} 
          className="mt-4 md:mt-0"
        >
          {showForm ? t('Cancel') : t('Share Your Suggestion')}
        </Button>
      </div>

      {/* Suggestion Form */}
      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{t('Submit Your Suggestion')}</CardTitle>
            <CardDescription>
              {t('Your feedback helps us improve the experience for all visitors')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Title')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('Brief title for your suggestion')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Category')}</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select a category')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="accommodation">{t('Accommodation')}</SelectItem>
                          <SelectItem value="activities">{t('Activities')}</SelectItem>
                          <SelectItem value="transport">{t('Transportation')}</SelectItem>
                          <SelectItem value="food">{t('Food & Dining')}</SelectItem>
                          <SelectItem value="safety">{t('Safety')}</SelectItem>
                          <SelectItem value="app">{t('App Improvement')}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Your Suggestion')}</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={t('Describe your suggestion or experience in detail')} 
                          className="min-h-[150px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Rating')}</FormLabel>
                      <FormControl>
                        <div className="flex items-center space-x-4">
                          <StarRating />
                          <span className="text-sm text-muted-foreground">
                            {ratingValue > 0 ? `${ratingValue}/5` : t('Select a rating')}
                          </span>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Image URL (Optional)')}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={t('Add an image URL to support your suggestion')} 
                          {...field}
                          value={field.value || ''}
                          onChange={(e) => field.onChange(e.target.value || null)}
                        />
                      </FormControl>
                      <FormDescription>
                        {t('Optional: Add an image URL to support your suggestion')}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-end">
                  <Button 
                    type="submit" 
                    disabled={createSuggestion.isPending}
                  >
                    {createSuggestion.isPending ? t('Submitting...') : t('Submit Suggestion')}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {/* Featured Suggestions */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          <Award className="inline-block w-6 h-6 mr-2 text-yellow-500" />
          {t('Featured Suggestions')}
        </h2>
        
        {isFeaturedLoading ? (
          <div className="text-center py-8">{t('Loading featured suggestions...')}</div>
        ) : featuredSuggestions && featuredSuggestions.length > 0 ? (
          <div>
            {featuredSuggestions.map(suggestion => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                {t('No featured suggestions available yet. Be the first to share your experience!')}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Your Suggestions */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">
          <MessageSquare className="inline-block w-6 h-6 mr-2" />
          {t('Your Suggestions')}
        </h2>
        
        {isUserLoading ? (
          <div className="text-center py-8">{t('Loading your suggestions...')}</div>
        ) : userSuggestions && userSuggestions.length > 0 ? (
          <div>
            {userSuggestions.map(suggestion => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                {t('You haven\'t submitted any suggestions yet. Share your experience to help others!')}
              </p>
              {!showForm && (
                <Button 
                  onClick={() => setShowForm(true)} 
                  className="mt-4"
                >
                  {t('Create Your First Suggestion')}
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
      
      <div className="mt-8 text-center">
        <Button variant="outline" asChild>
          <Link href="/"><span>{t('Back to Home')}</span></Link>
        </Button>
      </div>
    </div>
  );
}