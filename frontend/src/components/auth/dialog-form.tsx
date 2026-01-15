import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNavigate } from "react-router";
const dialogFormSchema = z.object({
  avatarUrl: z.any().refine((files) => files?.length > 0, {
    message: "Vui lòng chọn một file.",
  }),
});
type dialogFormValues = z.infer<typeof dialogFormSchema>;
export function DialogForm() {
  const {updateAvatar} = useAuthStore()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<dialogFormValues>({
    resolver: zodResolver(dialogFormSchema),
  });
  const onSubmit = async (data: dialogFormValues) => {
    try {
      const file = data.avatarUrl[0] 
      await updateAvatar(file)
      navigate('/')
    } catch (error) {
      console.error(error)
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Thay ảnh đại diện</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Cập nhập ảnh đại diện của bạn</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="avatarUrl">Ảnh</Label>
              <Input type="file" id="avatarUrl" {...register("avatarUrl")} />
              {errors.avatarUrl && (
                <p className="text-destructive text-sm">
                  {errors.avatarUrl.message as string}
                </p>
              )}
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Quay lại</Button>
              </DialogClose>
              <Button type="submit" disabled={isSubmitting}>
                Cập nhập
              </Button>
            </DialogFooter>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
