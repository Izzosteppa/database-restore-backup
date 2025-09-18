import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  Database, 
  Shield, 
  Zap, 
  Download, 
  Upload, 
  Server, 
  Clock, 
  CheckCircle,
  ArrowRight,
  Play
} from "lucide-react";

export default function Index() {
  const features = [
    {
      icon: Database,
      title: "Multi-Database Support",
      description: "Support for PostgreSQL, MySQL, MongoDB, SQLite, and more"
    },
    {
      icon: Shield,
      title: "Secure Backups",
      description: "Encrypted backups with multiple security layers"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized backup and restore operations"
    },
    {
      icon: Clock,
      title: "Scheduled Backups",
      description: "Automated backups on your schedule"
    }
  ];

  const databases = [
    { name: "PostgreSQL", color: "bg-blue-500" },
    { name: "MySQL", color: "bg-orange-500" },
    { name: "MongoDB", color: "bg-green-500" },
    { name: "SQLite", color: "bg-gray-500" },
    { name: "Redis", color: "bg-red-500" },
    { name: "MariaDB", color: "bg-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Database className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">BackupDB</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/backup">
                <Button>Backup</Button>
              </Link>
              <Link to="/restore">
                <Button>Restore</Button>
              </Link>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Professional Database Backup Solution
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Backup & Restore
            <br />
            <span className="text-primary">Any Database</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Professional-grade database backup utility that supports multiple database engines 
            with enterprise-level security and lightning-fast performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/backup">
              <Button className="w-full sm:w-auto">
                <Download className="w-5 h-5 mr-2" />
                Start Backup
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/restore">
              <Button className="w-full sm:w-auto outline">
                <Upload className="w-5 h-5 mr-2" />
                Restore Database
              </Button>
            </Link>
          </div>

          {/* Database Support */}
          <div className="mb-12">
            <p className="text-sm text-muted-foreground mb-4">Supports all major databases</p>
            <div className="flex flex-wrap justify-center gap-3">
              {databases.map((db) => (
                <Badge key={db.name} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${db.color}`} />
                  {db.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for professionals who need reliable, fast, and secure database management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple Three-Step Process
            </h2>
            <p className="text-xl text-muted-foreground">
              Get your database backed up or restored in minutes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full mx-auto mb-6">
                <Server className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Connect Database</h3>
              <p className="text-muted-foreground">
                Enter your database credentials securely. We support all major database engines.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full mx-auto mb-6">
                <Play className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. Configure & Run</h3>
              <p className="text-muted-foreground">
                Choose your backup options and let our optimized engine handle the rest.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Secure Storage</h3>
              <p className="text-muted-foreground">
                Your backup is encrypted and ready for download or automatic storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Protect Your Data?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start backing up your databases with enterprise-grade security and performance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/backup">
              <Button className="w-full sm:w-auto">
                <Download className="w-5 h-5 mr-2" />
                Create Backup Now
              </Button>
            </Link>
            <Link to="/restore">
              <Button className="w-full sm:w-auto border border-primary bg-transparent text-primary hover:bg-primary/10">
                <Upload className="w-5 h-5 mr-2" />
                Restore Database
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Database className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">BackupDB</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 BackupDB. Professional database backup solution.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
