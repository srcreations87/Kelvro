import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const createInquiry = useCreateInquiry();
  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertInquiry) => {
    createInquiry.mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">CONTACT US</h1>
            <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">
              Questions about our products or interested in a wholesale partnership? 
              Reach out to our team below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-secondary/20 p-8 border border-white/5">
              <h3 className="text-xl font-display text-white mb-6">DIRECT LINE</h3>
              <div className="space-y-6 text-muted-foreground">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white mb-1">Email</p>
                  <a href="mailto:support@kelvro.com" className="hover:text-white transition-colors">support@kelvro.com</a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white mb-1">Headquarters</p>
                  <p>1280 Titanium Drive<br/>Seattle, WA 98109<br/>United States</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white mb-1">Press Inquiries</p>
                  <a href="mailto:press@kelvro.com" className="hover:text-white transition-colors">press@kelvro.com</a>
                </div>
              </div>
            </div>

            <div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-xs font-bold text-white">Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="JOHN DOE" 
                            {...field} 
                            className="bg-transparent border-white/20 text-white rounded-none h-12 focus:border-white focus:ring-0" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-xs font-bold text-white">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="JOHN@EXAMPLE.COM" 
                            {...field} 
                            className="bg-transparent border-white/20 text-white rounded-none h-12 focus:border-white focus:ring-0" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-xs font-bold text-white">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="HOW CAN WE HELP?" 
                            {...field} 
                            className="bg-transparent border-white/20 text-white rounded-none min-h-[150px] resize-none focus:border-white focus:ring-0" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    disabled={createInquiry.isPending}
                    className="w-full h-14 bg-white text-black hover:bg-gray-200 uppercase tracking-widest font-bold text-sm rounded-none"
                  >
                    {createInquiry.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
