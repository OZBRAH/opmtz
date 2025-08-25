import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Camera } from "lucide-react";

export const Basics = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    weight: "",
    height: "",
    age: "",
    gender: "",
    photo: null as File | null,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, photo: file }));
    }
  };

  const handleContinue = () => {
    // Collect all user data from localStorage and form
    const userData = {
      weight: formData.weight,
      height: formData.height,
      age: formData.age,
      gender: formData.gender,
      goal: localStorage.getItem("user_goal"),
      training: localStorage.getItem("user_training"),
      fitnessLevel: localStorage.getItem("user_fitness_level"),
      activityLevel: localStorage.getItem("user_activity_level"),
      activityMultiplier: localStorage.getItem("user_activity_multiplier"),
      equipment: localStorage.getItem("user_equipment"),
      workoutTime: localStorage.getItem("user_workout_time"),
      focus: localStorage.getItem("user_focus"),
    };
    
    localStorage.setItem("user_data", JSON.stringify(userData));
    localStorage.setItem("onboarding_completed", "true");
    
    if (formData.photo) {
      localStorage.setItem("user_photo", "uploaded");
    }
    
    navigate("/onboarding/success");
  };

  const isFormValid = formData.weight && formData.height && formData.age && formData.gender;

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-12">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/onboarding/training")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">6 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-full bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Photo & Basics
            </h1>
            <p className="text-gray-400">
              Upload a clear front-facing photo of your physique to help our AI provide better workout recommendations.
            </p>
          </div>

          {/* Photo Upload */}
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-700 rounded-2xl p-8 text-center bg-gray-800/30">
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gray-700 rounded-full flex items-center justify-center">
                  <Camera size={24} className="text-gray-400" />
                </div>
                <div>
                  <p className="font-medium text-white">Upload Physique Photo</p>
                  <p className="text-sm text-gray-400">Front-facing photo for AI analysis</p>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button
                    type="button"
                    onClick={() => document.getElementById('photo-upload')?.click()}
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2"
                  >
                    Choose Photo
                  </Button>
                  <Button
                    type="button"
                    onClick={() => document.getElementById('camera-capture')?.click()}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2"
                  >
                    Take Photo
                  </Button>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="camera-capture"
                />
                {formData.photo && (
                  <p className="text-green-400 text-sm">
                    ✓ Photo uploaded: {formData.photo.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="weight" className="text-white">Weight</Label>
                <Input
                  id="weight"
                  placeholder="165"
                  value={formData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="height" className="text-white">Height</Label>
                <Select onValueChange={(value) => handleInputChange("height", value)}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select height" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="4'10">4'10"</SelectItem>
                    <SelectItem value="4'11">4'11"</SelectItem>
                    <SelectItem value="5'0">5'0"</SelectItem>
                    <SelectItem value="5'1">5'1"</SelectItem>
                    <SelectItem value="5'2">5'2"</SelectItem>
                    <SelectItem value="5'3">5'3"</SelectItem>
                    <SelectItem value="5'4">5'4"</SelectItem>
                    <SelectItem value="5'5">5'5"</SelectItem>
                    <SelectItem value="5'6">5'6"</SelectItem>
                    <SelectItem value="5'7">5'7"</SelectItem>
                    <SelectItem value="5'8">5'8"</SelectItem>
                    <SelectItem value="5'9">5'9"</SelectItem>
                    <SelectItem value="5'10">5'10"</SelectItem>
                    <SelectItem value="5'11">5'11"</SelectItem>
                    <SelectItem value="6'0">6'0"</SelectItem>
                    <SelectItem value="6'1">6'1"</SelectItem>
                    <SelectItem value="6'2">6'2"</SelectItem>
                    <SelectItem value="6'3">6'3"</SelectItem>
                    <SelectItem value="6'4">6'4"</SelectItem>
                    <SelectItem value="6'5">6'5"</SelectItem>
                    <SelectItem value="6'6">6'6"</SelectItem>
                    <SelectItem value="6'7">6'7"</SelectItem>
                    <SelectItem value="6'8">6'8"</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="gender" className="text-white">Gender</Label>
              <Select onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="age" className="text-white">Age</Label>
              <Input
                id="age"
                placeholder="25"
                value={formData.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Continue button */}
        <div className="mt-12">
          <Button
            onClick={handleContinue}
            disabled={!isFormValid}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Finish Setup
          </Button>
        </div>
      </div>
    </div>
  );
};