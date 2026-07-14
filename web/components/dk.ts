"use client";

/**
 * Client boundary for the Invana Design Kit.
 *
 * @invana/ui ships without "use client" directives but uses React context at
 * module scope, so importing its barrel from a Server Component throws
 * "createContext is not a function". Re-exporting here behind "use client" gives
 * Server Components valid client references.
 *
 * RECOMMENDED DESIGN-KIT FIX: publish @invana/ui with "use client" banners
 * (tsup `banner: { js: '"use client"' }`) so consumers don't need this shim.
 */
export {
  cn,
  Button,
  buttonVariants,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Separator,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@invana/ui";
