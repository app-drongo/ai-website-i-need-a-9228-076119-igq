// Features Component
// Generated: 2025-08-28T11:21:15.970Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  TrendingUp, 
  Target, 
  Lightbulb, 
  DollarSign, 
  Network,
  Rocket,
  Award,
  MapPin
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Users,
      title: "Mentorat Expert",
      description: "Accompagnement personnalisé par des entrepreneurs à succès et des experts sectoriels.",
      badge: "Mentorat"
    },
    {
      icon: DollarSign,
      title: "Accès au Financement",
      description: "Connexion directe avec VCs, business angels et fonds d'investissement parisiens.",
      badge: "Financement"
    },
    {
      icon: Target,
      title: "Stratégie Go-to-Market",
      description: "Développement de votre stratégie commerciale et validation de votre marché.",
      badge: "Stratégie"
    },
    {
      icon: Network,
      title: "Réseau d'Entrepreneurs",
      description: "Intégration dans l'écosystème startup parisien et européen le plus dynamique.",
      badge: "Réseau"
    },
    {
      icon: Lightbulb,
      title: "Innovation Tech",
      description: "Support technique et technologique pour développer votre produit MVP.",
      badge: "Innovation"
    },
    {
      icon: TrendingUp,
      title: "Croissance Accélérée",
      description: "Méthodologies éprouvées pour scaler rapidement votre startup.",
      badge: "Croissance"
    },
    {
      icon: Rocket,
      title: "Programme Intensif",
      description: "6 mois d'accélération intensive avec workshops, pitch training et demo day.",
      badge: "Programme"
    },
    {
      icon: Award,
      title: "Certification Startup",
      description: "Reconnaissance officielle et label qualité pour votre startup.",
      badge: "Certification"
    },
    {
      icon: MapPin,
      title: "Hub Parisien",
      description: "Espaces de coworking premium au cœur de Paris et accès aux événements tech.",
      badge: "Localisation"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Notre Accompagnement
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Tout ce dont vous avez besoin pour
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Réussir votre Startup
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Un écosystème complet d'accompagnement conçu pour transformer votre idée 
            en entreprise prospère dans l'écosystème parisien.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Prêt à rejoindre la prochaine promotion ?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Postuler au Programme
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Télécharger la Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}