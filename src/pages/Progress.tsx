import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileUpload } from "@/components/ui/file-upload";
import { useProgress } from "@/hooks/useProgress";
import { Camera, TrendingUp, Loader2, Scale } from "lucide-react";
import { useState, useEffect } from "react";

export const Progress = () => {
  const { progressPhotos, addProgressPhoto, isAddingPhoto } = useProgress();
  const [currentWeight, setCurrentWeight] = useState("");
  const [weightHistory, setWeightHistory] = useState<{date: string, weight: number}[]>([]);
  
  useEffect(() => {
    const savedHistory = localStorage.getItem('weight_history');
    if (savedHistory) {
      setWeightHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleProgressPhotoUpload = (file: File) => {
    addProgressPhoto(file);
  };
  
  const handleWeightSubmit = () => {
    if (currentWeight && !isNaN(parseFloat(currentWeight))) {
      const newEntry = {
        date: new Date().toISOString(),
        weight: parseFloat(currentWeight)
      };
      const updatedHistory = [...weightHistory, newEntry].slice(-30); // Keep last 30 entries
      setWeightHistory(updatedHistory);
      localStorage.setItem('weight_history', JSON.stringify(updatedHistory));
      setCurrentWeight("");
    }
  };
  
  const getLatestWeight = () => {
    return weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : null;
  };
  
  const getWeightChange = () => {
    if (weightHistory.length < 2) return null;
    const latest = weightHistory[weightHistory.length - 1].weight;
    const previous = weightHistory[weightHistory.length - 2].weight;
    return latest - previous;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-foreground">Progress</h1>
        <p className="text-muted-foreground">Track your transformation</p>
      </div>

      <div className="px-6 space-y-6">
        {/* Progress Photos */}
        <Card className="p-6 bg-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">Progress Photos</h3>
            <FileUpload onFileSelect={handleProgressPhotoUpload} disabled={isAddingPhoto}>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isAddingPhoto}>
                {isAddingPhoto ? (
                  <Loader2 size={16} className="mr-2 animate-spin" />
                ) : (
                  <Camera size={16} className="mr-2" />
                )}
                {isAddingPhoto ? 'Analyzing...' : 'Add Photo'}
              </Button>
            </FileUpload>
          </div>

          {progressPhotos.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {progressPhotos.map((photo) => (
                <div key={photo.id} className="relative">
                  <img 
                    src={photo.url} 
                    alt={`Progress photo from ${photo.date}`}
                    className="w-full aspect-[3/4] object-cover rounded-lg"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    {new Date(photo.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
              <Camera size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">No progress photos yet</p>
              <FileUpload onFileSelect={handleProgressPhotoUpload} disabled={isAddingPhoto}>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isAddingPhoto}>
                  {isAddingPhoto ? (
                    <Loader2 size={16} className="mr-2 animate-spin" />
                  ) : (
                    <Camera size={16} className="mr-2" />
                  )}
                  {isAddingPhoto ? 'Analyzing...' : 'Take your first photo'}
                </Button>
              </FileUpload>
            </div>
          )}
        </Card>

        {/* Weight Trend */}
        <Card className="p-6 bg-card border border-border">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} className="text-accent" />
            <h3 className="font-semibold text-foreground">Weight Trend</h3>
          </div>

          {/* Weight Input */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-2">
              <Scale size={16} className="text-accent" />
              <Label htmlFor="weight" className="text-white font-medium">Log Weight</Label>
            </div>
            <div className="flex gap-2">
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="Enter weight in lbs"
                value={currentWeight}
                onChange={(e) => setCurrentWeight(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              <Button 
                onClick={handleWeightSubmit}
                disabled={!currentWeight}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Log
              </Button>
            </div>
          </div>

          {/* Current Weight Display */}
          {getLatestWeight() && (
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-foreground mb-2">{getLatestWeight()} lbs</div>
              {getWeightChange() && (
                <div className={`text-sm ${
                  getWeightChange()! > 0 ? 'text-red-400' : 'text-green-400'
                }`}>
                  {getWeightChange()! > 0 ? '+' : ''}{getWeightChange()!.toFixed(1)} lbs from last entry
                </div>
              )}
            </div>
          )}

          {/* Weight History */}
          {weightHistory.length > 0 ? (
            <div className="space-y-2">
              <h4 className="font-medium text-foreground mb-3">Recent Entries</h4>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {weightHistory.slice(-5).reverse().map((entry, index) => (
                  <div key={index} className="flex justify-between items-center py-1 px-2 rounded bg-gray-800">
                    <span className="text-sm text-gray-300">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                    <span className="text-sm font-medium text-white">{entry.weight} lbs</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-4 text-muted-foreground">
              No weight entries yet. Log your first weight above!
            </div>
          )}
        </Card>

        {/* AI Body Analysis */}
        <Card className="p-6 bg-card border border-border">
          <h3 className="font-semibold text-foreground mb-4">AI Body Analysis</h3>
          {progressPhotos.length > 0 && progressPhotos[0].analysis ? (
            <div className="space-y-4">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-foreground mb-1">
                  {progressPhotos[0].analysis.overallScore}/100
                </div>
                <p className="text-sm text-muted-foreground">Overall Score</p>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Strengths</h4>
                  {progressPhotos[0].analysis.strengths.map((strength, index) => (
                    <div key={index} className="flex items-start gap-3 mb-2">
                      <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                      <p className="text-sm text-foreground">{strength}</p>
                    </div>
                  ))}
                </div>
                
                <div>
                  <h4 className="font-medium text-foreground mb-2">Areas for Improvement</h4>
                  {progressPhotos[0].analysis.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-start gap-3 mb-2">
                      <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                      <p className="text-sm text-foreground">{improvement}</p>
                    </div>
                  ))}
                </div>
                
                <div>
                  <h4 className="font-medium text-foreground mb-2">Recommendations</h4>
                  {progressPhotos[0].analysis.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-3 mb-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                      <p className="text-sm text-foreground">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">Upload a progress photo to get AI-powered body analysis</p>
              <FileUpload onFileSelect={handleProgressPhotoUpload} disabled={isAddingPhoto}>
                <Button variant="outline" className="border-accent text-accent hover:bg-accent/10" disabled={isAddingPhoto}>
                  {isAddingPhoto ? (
                    <Loader2 size={16} className="mr-2 animate-spin" />
                  ) : (
                    <Camera size={16} className="mr-2" />
                  )}
                  {isAddingPhoto ? 'Analyzing...' : 'Upload Photo for Analysis'}
                </Button>
              </FileUpload>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};