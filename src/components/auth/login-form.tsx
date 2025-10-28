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

const formSchema = z.object({
  usernameOrEmail: z.string().min(1, { message: "Email or username is required." }),
  password: z.string().min(4, { message: "Password must be at least 4 characters." }),
});

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();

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
              <FormLabel className="text-xs font-light">Email</FormLabel>
                <FormControl>
                  <Input placeholder="username@gmail.com" {...field} className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:ring-blue-500 focus:ring-2" />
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
              <FormLabel className="text-xs font-light">Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Password" {...field} className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:ring-blue-500 focus:ring-2" />
                </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="text-right">
            <Link href="#" className="text-xs font-light text-blue-400 hover:underline">
                Forgot Password?
            </Link>
        </div>
        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold">Sign In</Button>
      </form>
    </Form>
  );
}
