import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { analyzeBodyPhoto, BodyAnalysis, ProgressPhoto } from '@/services/api';
import { saveProgressPhoto, getProgressPhotos, deleteProgressPhoto, getUserData, generateId } from '@/services/storage';
import { toast } from 'sonner';

export const useProgress = () => {
  const queryClient = useQueryClient();

  // Get progress photos
  const { data: progressPhotos = [], isLoading } = useQuery({
    queryKey: ['progressPhotos'],
    queryFn: getProgressPhotos,
  });

  // Add progress photo mutation
  const addProgressPhotoMutation = useMutation({
    mutationFn: async (imageFile: File) => {
      const userData = getUserData();
      if (!userData) {
        throw new Error('User data not found. Please complete onboarding first.');
      }

      // Create image URL for display
      const imageUrl = URL.createObjectURL(imageFile);
      
      // Analyze the photo
      const analysis = await analyzeBodyPhoto(imageFile, userData);
      
      const progressPhoto: ProgressPhoto = {
        id: generateId(),
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        url: imageUrl,
        analysis,
      };

      saveProgressPhoto(progressPhoto);
      return progressPhoto;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progressPhotos'] });
      toast.success('Progress photo analyzed and saved!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to analyze progress photo');
    },
  });

  // Delete progress photo mutation
  const deleteProgressPhotoMutation = useMutation({
    mutationFn: deleteProgressPhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progressPhotos'] });
      toast.success('Progress photo deleted');
    },
  });

  return {
    progressPhotos,
    isLoading,
    addProgressPhoto: addProgressPhotoMutation.mutate,
    deleteProgressPhoto: deleteProgressPhotoMutation.mutate,
    isAddingPhoto: addProgressPhotoMutation.isPending,
  };
};
