import { useForm } from 'react-hook-form@7.55.0';
import { toast } from 'sonner@2.0.3';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { signup, signin } from '@/lib/api';

interface AuthFormValues {
  username: string;
  password: string;
}

interface AuthModalProps {
  mode: 'signup' | 'signin';
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ mode, open, onClose }: AuthModalProps) {
  const { login } = useAuth();
  const form = useForm<AuthFormValues>({ defaultValues: { username: '', password: '' } });

  const onSubmit = async (values: AuthFormValues) => {
    try {
      const fn = mode === 'signup' ? signup : signin;
      const { token, username } = await fn(values.username, values.password);
      login(token, username);
      toast.success(mode === 'signup' ? 'Account created! Welcome!' : `Welcome back, ${username}!`);
      form.reset();
      onClose();
    } catch (err: unknown) {
      const error = err as Error;
      toast.error(error.message ?? 'Something went wrong');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{mode === 'signup' ? 'Create Account' : 'Sign In'}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              rules={{ required: 'Username is required', minLength: { value: 3, message: 'At least 3 characters' } }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              rules={{ required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Enter password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting
                ? 'Please wait...'
                : mode === 'signup'
                ? 'Sign Up'
                : 'Sign In'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
