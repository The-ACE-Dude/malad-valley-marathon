import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "non-binary", "prefer-not-to-say"], {
    error: "Gender is required",
  }),
  state: z.string().min(1, "State is required"),
  country: z.string().min(1, "Country is required"),
  shirtSize: z.enum(["XS", "S", "M", "L", "XL", "XXL"], {
    error: "Shirt size is required",
  }),
  emergencyName: z.string().min(1, "Emergency contact name is required"),
  emergencyPhone: z.string().min(1, "Emergency contact phone is required"),
  emergencyRelationship: z.string().min(1, "Relationship is required"),
  teamName: z.string().optional(),
});

export type DetailsFormData = z.infer<typeof schema>;

interface Step2Props {
  defaultValues?: Partial<DetailsFormData>;
  onBack: () => void;
  onNext: (data: DetailsFormData) => void;
}

export default function Step2Details({
  defaultValues,
  onBack,
  onNext,
}: Step2Props) {
  const [joinTeam, setJoinTeam] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DetailsFormData>({
    resolver: zodResolver(schema),
    defaultValues: { country: "USA", ...defaultValues },
  });

  const field = (
    label: string,
    id: keyof DetailsFormData,
    type = "text",
    optional = false,
  ) => (
    <div>
      <Label htmlFor={id} className="text-sm font-medium mb-1.5 block">
        {label}{" "}
        {optional && <span className="text-muted-foreground">(optional)</span>}
      </Label>
      <Input
        id={id}
        type={type}
        data-ocid={`register.${id}_input`}
        {...register(id)}
        className={`bg-card ${errors[id] ? "border-destructive" : ""}`}
      />
      {errors[id] && (
        <p className="text-destructive text-xs mt-1">{errors[id]?.message}</p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {field("First Name", "firstName")}
          {field("Last Name", "lastName")}
          {field("Email Address", "email", "email")}
          {field("Phone", "phone", "tel", true)}
          {field("Date of Birth", "dateOfBirth", "date")}
          <div>
            <Label className="text-sm font-medium mb-1.5 block">Gender</Label>
            <Select
              onValueChange={(v) =>
                setValue("gender", v as DetailsFormData["gender"])
              }
            >
              <SelectTrigger
                data-ocid="register.gender_select"
                className="bg-card"
              >
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="non-binary">Non-binary</SelectItem>
                <SelectItem value="prefer-not-to-say">
                  Prefer not to say
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && (
              <p className="text-destructive text-xs mt-1">
                {errors.gender.message}
              </p>
            )}
          </div>
          {field("State / Province", "state")}
          {field("Country", "country")}
          <div>
            <Label className="text-sm font-medium mb-1.5 block">
              T-Shirt Size
            </Label>
            <Select
              onValueChange={(v) =>
                setValue("shirtSize", v as DetailsFormData["shirtSize"])
              }
            >
              <SelectTrigger
                data-ocid="register.shirt_size_select"
                className="bg-card"
              >
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.shirtSize && (
              <p className="text-destructive text-xs mt-1">
                {errors.shirtSize.message}
              </p>
            )}
          </div>
        </div>

        <div className="border border-border rounded-xl p-4 space-y-3">
          <h3 className="font-semibold text-foreground">Emergency Contact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {field("Full Name", "emergencyName")}
            {field("Phone Number", "emergencyPhone", "tel")}
            {field("Relationship", "emergencyRelationship")}
          </div>
        </div>

        <div className="border border-border rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Team Registration</p>
              <p className="text-sm text-muted-foreground">
                Joining a team or creating one?
              </p>
            </div>
            <Switch
              data-ocid="register.team_toggle"
              checked={joinTeam}
              onCheckedChange={setJoinTeam}
            />
          </div>
          {joinTeam && (
            <div className="mt-4">
              <Label className="text-sm font-medium mb-1.5 block">
                Team Name
              </Label>
              <Input
                data-ocid="register.team_name_input"
                {...register("teamName")}
                placeholder="Enter or create team name"
                className="bg-card"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <Button
          type="button"
          variant="outline"
          data-ocid="register.back_step2_button"
          onClick={onBack}
        >
          ← Previous
        </Button>
        <Button
          type="submit"
          data-ocid="register.continue_step2_button"
          className="bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold px-8"
        >
          Continue to Extras →
        </Button>
      </div>
    </form>
  );
}
