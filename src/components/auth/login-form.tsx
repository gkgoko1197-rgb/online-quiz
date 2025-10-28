
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useAuthModal } from "./auth-modal-provider";

const formSchema = z.object({
  usernameOrEmail: z.string().min(1, { message: "Email or username is required." }),
  password: z.string().min(4, { message: "Password must be at least 4 characters." }),
});

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();
  
  // Attempt to get setOpen from context, but don't fail if it's not there (e.g., on a dedicated login page)
  let setOpen: (open: boolean) => void = () => {};
  try {
    const authModal = useAuthModal();
    setOpen = authModal.setOpen;
  } catch (error) {
    // console.log("LoginForm not used within AuthModalProvider. This is expected on the login page.");
  }


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usernameOrEmail: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const { usernameOrEmail, password } = values;
    
    const isGoko = (usernameOrEmail.toLowerCase() === 'goko' || usernameOrEmail.toLowerCase() === 'goko@quizme.com') && password === '1197';

    if (isGoko) {
      login();
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      if (setOpen) {
          setOpen(false);
      }
      router.push('/');
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid credentials.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="usernameOrEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white/80">Email</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="username@gmail.com" 
                    {...field} 
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:bg-white/10"
                  />
                </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white/80">Password</FormLabel>
                <FormControl>
                  <Input 
                    type="password" 
                    placeholder="Password" 
                    {...field} 
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:bg-white/10"
                  />
                </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="text-right text-xs">
            <Link href="#" className="text-white/60 hover:text-white hover:underline">
                Forgot Password?
            </Link>
        </div>
        <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-base h-11">Sign In</Button>
      </form>
    </Form>
  );
}
