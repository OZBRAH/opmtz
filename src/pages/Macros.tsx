import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import { FileUpload } from "@/components/ui/file-upload";
import { useMeals } from "@/hooks/useMeals";
import { useMacros } from "@/hooks/useMacros";
import { Plus, Search, Camera, Loader2 } from "lucide-react";

const quickAddItems = [
  "Chicken & Rice",
  "Greek Yogurt", 
  "Oats",
  "Protein Shake",
  "Banana",
  "Almonds"
];

export const Macros = () => {
  const { current, targets } = useMacros();
  const { todaysMeals, addMeal, isAddingMeal } = useMeals();
  
  const caloriePercentage = (current.calories / targets.calories) * 100;
  const proteinPercentage = (current.protein / targets.protein) * 100;
  const carbsPercentage = (current.carbs / targets.carbs) * 100;
  const fatsPercentage = (current.fats / targets.fats) * 100;

  const handleMealPhotoUpload = (file: File) => {
    addMeal(file);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-foreground">Macros</h1>
        <p className="text-muted-foreground">Track your daily nutrition</p>
      </div>

      <div className="px-6 space-y-6">
        {/* Daily Overview */}
        <Card className="p-6 bg-card border border-border">
          {/* Calories Circle */}
          <div className="flex justify-center mb-8">
            <ProgressRing
              percentage={caloriePercentage}
              size={140}
              strokeWidth={10}
              color="hsl(var(--accent))"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">{current.calories}</div>
                <div className="text-sm text-muted-foreground">/ {Math.round(targets.calories)} kcal</div>
              </div>
            </ProgressRing>
          </div>

          {/* Macro Breakdown */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-protein rounded-full"></div>
                <span className="font-medium text-foreground">Protein</span>
              </div>
              <div className="text-right">
                <div className="font-semibold text-foreground">{current.protein}g / {targets.protein}g</div>
                <Progress 
                  value={proteinPercentage} 
                  className="w-20 h-2 mt-1" 
                  style={{ 
                    background: 'hsl(var(--muted))',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-carbs rounded-full"></div>
                <span className="font-medium text-foreground">Carbs</span>
              </div>
              <div className="text-right">
                <div className="font-semibold text-foreground">{current.carbs}g / {targets.carbs}g</div>
                <Progress 
                  value={carbsPercentage} 
                  className="w-20 h-2 mt-1"
                  style={{ 
                    background: 'hsl(var(--muted))',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-fats rounded-full"></div>
                <span className="font-medium text-foreground">Fats</span>
              </div>
              <div className="text-right">
                <div className="font-semibold text-foreground">{current.fats}g / {targets.fats}g</div>
                <Progress 
                  value={fatsPercentage} 
                  className="w-20 h-2 mt-1"
                  style={{ 
                    background: 'hsl(var(--muted))',
                  }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Meals */}
        <Card className="p-6 bg-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">Today's Meals</h3>
            <FileUpload onFileSelect={handleMealPhotoUpload} disabled={isAddingMeal}>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isAddingMeal}>
                {isAddingMeal ? (
                  <Loader2 size={16} className="mr-2 animate-spin" />
                ) : (
                  <Camera size={16} className="mr-2" />
                )}
                {isAddingMeal ? 'Analyzing...' : 'Add Meal Photo'}
              </Button>
            </FileUpload>
          </div>

          {/* Recent Meals */}
          {todaysMeals.length > 0 ? (
            <div className="space-y-4 mb-6">
              {todaysMeals.map((meal) => (
                <div key={meal.id} className="flex items-center gap-4 p-4 rounded-lg bg-surface-elevated border border-border">
                  <img 
                    src={meal.image} 
                    alt={meal.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{meal.name}</h4>
                    <p className="text-sm text-muted-foreground">{meal.time}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs">
                      <span className="text-foreground">{meal.calories} kcal</span>
                      <span className="text-protein">P: {meal.protein}g</span>
                      <span className="text-carbs">C: {meal.carbs}g</span>
                      <span className="text-fats">F: {meal.fats}g</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No meals logged yet</p>
              <FileUpload onFileSelect={handleMealPhotoUpload} disabled={isAddingMeal}>
                <Button variant="outline" className="border-accent text-accent hover:bg-accent/10" disabled={isAddingMeal}>
                  {isAddingMeal ? (
                    <Loader2 size={16} className="mr-2 animate-spin" />
                  ) : (
                    <Camera size={16} className="mr-2" />
                  )}
                  {isAddingMeal ? 'Analyzing...' : 'Add your first meal'}
                </Button>
              </FileUpload>
            </div>
          )}

          {/* Meal Sections */}
          <div className="space-y-3">
            {["Meal 1", "Meal 2", "Meal 3", "Meal 4", "Meal 5", "Snacks"].map((mealType) => (
              <div key={mealType} className="p-4 border border-dashed border-border rounded-lg">
                <Button variant="ghost" className="w-full text-muted-foreground hover:text-foreground">
                  <Plus size={16} className="mr-2" />
                  Add {mealType}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Add */}
        <Card className="p-6 bg-card border border-border">
          <h3 className="font-semibold text-foreground mb-4">Quick Add</h3>
          <div className="flex flex-wrap gap-2">
            {quickAddItems.map((item) => (
              <Button 
                key={item} 
                variant="outline" 
                size="sm"
                className="border-border text-muted-foreground hover:border-accent hover:text-accent"
              >
                <Plus size={14} className="mr-1" />
                {item}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};