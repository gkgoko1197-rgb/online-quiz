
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
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useLoginPanel } from "./login-panel-provider";

const formSchema = z.object({
  usernameOrEmail: z.string().min(1, { message: "Email or username is required." }),
  password: z.string().min(4, { message: "Password must be at least 4 characters." }),
});

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();
  const { setOpen } = useLoginPanel();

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
      setOpen(false); // Close the panel on successful login
      // router.push('/'); // No need to redirect if login is in-page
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
              <FormLabel>Email or Username</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="goko@quizme.com" 
                    {...field} 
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
              <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    {...field} 
                  />
                </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Sign In</Button>
      </form>
    </Form>
  );
}
