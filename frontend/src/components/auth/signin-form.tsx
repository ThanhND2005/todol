import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "../ui/label";
import {z} from 'zod'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import { useAuthStore } from "@/stores/useAuthStore";
import { useNavigate } from "react-router";
const SignInSchema = z.object({
    username: z.string().min(1,"Tên đăng nhập không được để trống"),
    password: z.string().min(1,"Mật khẩu không được để trống")
})
type SignInFormValues = z.infer<typeof SignInSchema>
export function SigninForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const {signIn} = useAuthStore();
  const navigate = useNavigate();
  const {register, handleSubmit, formState :{errors,isSubmitting}} = useForm<SignInFormValues>({
    resolver: zodResolver(SignInSchema)
  })
  const onSubmit = async (data : SignInFormValues) =>{
      const {username, password} = data 
      await signIn(username,password);
      navigate('/');
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-2 text-center">
                <a href="/" className="mx-auto block w-fit text-center">
                  <img src="/logo.svg" alt="logo" className="size-30" />
                </a>
                <h1 className="text-2xl font-bold">Đăng nhập</h1>
                <p className="text-muted-foreground text-sm text-balance">
                  Chào mừng bạn, hãy cùng đăng nhập nhé
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Label htmlFor="username" className="block text-sm">
                  Tên đăng nhập
                </Label>
                <Input type="text" id="username" {...register("username")}></Input>
                {errors.username && <p className="text-destructive text-sm">
                    {errors.username.message}</p>}
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="password" className="block text-sm">
                  Mật khẩu
                </Label>
                <Input type="password" id="password" {...register("password")}></Input>
                {errors.password && <p className="text-destructive text-sm">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Đăng nhập
              </Button>
              <div className="text-center">
                Bạn chưa có tài khoản ? <a href="/signin">Đăng kí</a>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/placeholderSignUp.svg"
              alt="Image"
              className="absolute top-1/2 -translate-y-1/2 object-cover "
            />
          </div>
        </CardContent>
      </Card>
      <div className="px-6 text-center">
        Bằng việc tiếp tục bạn đồng ý với <a href="#">chính sách bảo mật</a> và{" "}
        <a href="#">điều khoản dịch vụ của chúng tôi</a>.
      </div>
    </div>
  );
}
