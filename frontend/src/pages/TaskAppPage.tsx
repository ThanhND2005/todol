import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/stores/useAuthStore";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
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
import { use } from "react";



const TaskSchema = z.object({
  title: z.string(),
  detail: z.string(),
});
type TaskFormValue = z.infer<typeof TaskSchema>;
type TaskCardValue = {
  taskId : string, 
  title: string, 
  detail: string
}
export default function TaskAppPage() {
  const { tasks, addTask, deleteTask } = useAuthStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValue>({
    resolver: zodResolver(TaskSchema),
  });
  const {register: registerD, handleSubmit: handleSubmitD, formState :{errors : errorsD,isSubmitting : isSubmittingD}} = useForm<TaskCardValue>();
  const onSubmit = async (data: TaskFormValue) => {
    const { title, detail } = data;
    await addTask(title, detail);
  };
  const onComplete = async (data: TaskCardValue) => {
    const { taskId } = data;
    await deleteTask(taskId);
  };
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="bg-muted/50 aspect-video rounded-xl"></div>
            <div className="bg-muted/50 aspect-video rounded-xl"></div>
            <div className="bg-muted/50 aspect-video rounded-xl"></div>
          </div>
          <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min ">
            <div className="flex flex-col gap-3">
              {tasks?.map((task) => (
                <li
                  key={task._id}
                  className="list-none border p-4 rounded-md shadow-sm bg-white"
                >
                  <form onSubmit={handleSubmitD(onComplete)}>
                    <Input type="hidden" id="taskId" value={task._id} readOnly {...registerD("taskId")}/>
                    <div className="flex flex-col gap-3">
                      <div>
                        
                        <Label
                          htmlFor={`title-${task._id}`}
                          className="text-sm block font-bold mb-1"
                        >
                          Tiêu đề
                        </Label>
                        <Input
                          type="text"
                          id="title"
                          value={task.title}
                          readOnly
                          {...registerD("title")}
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor={`detail-${task._id}`}
                          className="text-sm block font-bold mb-1"
                        >
                          Mô tả
                        </Label>
                        <Input
                          type="text"
                          id={`detail-${task._id}`}
                          value={task.detail}
                          readOnly
                          {...registerD("detail")}
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isSubmittingD}
                      >
                        Xong
                      </Button>
                    </div>
                  </form>
                </li>
              ))}
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button type="button" className="w-full mt-4">
                  Tạo task mới
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-3"
                >
                  <DialogHeader>
                    <DialogTitle>Tạo task mới</DialogTitle>
                  </DialogHeader>
                  <Label htmlFor="title" className="text-sm block">
                    Tiêu đề
                  </Label>
                  <Input
                    type="text"
                    id="title"
                    placeholder="nhập tiêu đề"
                    {...register("title")}
                  />
                  {errors.title && (
                    <p className="text-destructive text-sm">
                      {errors.title?.message}
                    </p>
                  )}
                  <Label htmlFor="detail" className="text-sm block">
                    Chi tiết
                  </Label>
                  <Input
                    type="text"
                    id="title"
                    placeholder="nhập tiêu đề"
                    {...register("detail")}
                  />
                  {errors.detail && (
                    <p className="text-destructive text-sm">
                      {errors.detail?.message}
                    </p>
                  )}
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline" className="text-danger">
                        Hủy
                      </Button>
                    </DialogClose>
                    <Button type="submit" disabled={isSubmitting}>
                      Tạo
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
