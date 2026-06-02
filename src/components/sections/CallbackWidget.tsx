import { Button } from "@/components/ui/button";

export function CallbackWidget() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl border-2 border-primary/20 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative z-10">Confused where to start?</h2>
          <p className="text-lg text-muted-foreground mb-8 relative z-10">
            Enter your number and let our counselor clear the path for you.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto relative z-10" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="tel" 
              placeholder="+91 Enter your mobile number" 
              className="flex-1 px-6 py-4 rounded-xl border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg transition-all"
              required
            />
            <Button type="submit" size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-auto py-4 px-8 text-lg rounded-xl shadow-lg">
              Get Callback
            </Button>
          </form>
          
          <p className="text-sm text-muted-foreground mt-6 relative z-10 font-medium">
            * We'll call you within 2 hours during business hours.
          </p>
        </div>
      </div>
    </section>
  );
}
