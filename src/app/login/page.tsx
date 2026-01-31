'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useFirebase } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Icons } from '@/components/icons';
import { UserRole } from '@/lib/types';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { auth, firestore } = useFirebase();

  const handleAuthAction = async (action: 'login' | 'signup') => {
    setIsLoading(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      let userCredential;
      if (action === 'login') {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Create user profile in Firestore
        const userRef = doc(firestore, 'users', user.uid);
        const newUser = {
            uid: user.uid,
            displayName: email.split('@')[0],
            email: user.email,
            availableRoles: ['donor', 'recycler', 'artist'] as UserRole[],
            activeMode: 'donor' as UserRole,
            location: { latitude: 34.0522, longitude: -118.2437 },
            isCertified: false,
            createdAt: new Date(),
        }
        await setDoc(userRef, newUser);
      }
      toast({ title: action === 'login' ? 'Login Successful' : 'Signup Successful' });
      router.push('/');
    } catch (error: any) {
      toast({
        title: 'Authentication Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnonymousSignIn = async () => {
    setIsLoading(true);
    try {
        await setPersistence(auth, browserLocalPersistence);
        const userCredential = await signInAnonymously(auth);
        const user = userCredential.user;

        // Create user profile in Firestore
        const userRef = doc(firestore, 'users', user.uid);
        const newUser = {
            uid: user.uid,
            displayName: 'Anonymous User',
            email: `anonymous-${user.uid}@example.com`,
            availableRoles: ['donor', 'recycler', 'artist'] as UserRole[],
            activeMode: 'donor' as UserRole,
            location: { latitude: 34.0522, longitude: -118.2437 },
            isCertified: false,
            createdAt: new Date(),
        }
        setDocumentNonBlocking(userRef, newUser, { merge: true });

        toast({ title: 'Signed in as Guest' });
        router.push('/');
    } catch (error: any) {
        toast({
            title: 'Authentication Error',
            description: error.message,
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center space-y-4">
            <Icons.logo className="h-12 w-12 text-primary" />
            <h1 className="text-3xl font-bold">Welcome to CycleTech Global</h1>
            <p className="text-muted-foreground">Log in or create an account to join the mission.</p>
            <Tabs defaultValue="login" className="w-full max-w-sm">
                <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
                <TabsContent value="login">
                <Card>
                    <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>
                        Enter your credentials to access your account.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                    <div className="space-y-1">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="m@example.com"
                        disabled={isLoading}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        />
                    </div>
                    </CardContent>
                    <CardFooter>
                    <Button onClick={() => handleAuthAction('login')} disabled={isLoading} className="w-full">
                        {isLoading ? 'Logging in...' : 'Login'}
                    </Button>
                    </CardFooter>
                </Card>
                </TabsContent>
                <TabsContent value="signup">
                <Card>
                    <CardHeader>
                    <CardTitle>Sign Up</CardTitle>
                    <CardDescription>
                        Create an account to start your journey with us.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                    <div className="space-y-1">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input
                        id="signup-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="m@example.com"
                        disabled={isLoading}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                        id="signup-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        />
                    </div>
                    </CardContent>
                    <CardFooter>
                    <Button onClick={() => handleAuthAction('signup')} disabled={isLoading} className="w-full">
                        {isLoading ? 'Creating account...' : 'Sign Up'}
                    </Button>
                    </CardFooter>
                </Card>
                </TabsContent>
            </Tabs>
            <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                        Or continue as
                    </span>
                </div>
            </div>
             <Button onClick={handleAnonymousSignIn} variant="secondary" disabled={isLoading} className="w-full max-w-sm">
                A Guest
            </Button>
        </div>
    </div>
  );
}
