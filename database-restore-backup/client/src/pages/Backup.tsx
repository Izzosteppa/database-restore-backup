import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { 
  Database, 
  Download, 
  Settings, 
  Shield, 
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Play
} from "lucide-react";

export default function Backup() {
  const [isConnected, setIsConnected] = useState(false);
  const [isBackupRunning, setIsBackupRunning] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [backupComplete, setBackupComplete] = useState(false);

  const [connectionForm, setConnectionForm] = useState({
    dbType: "",
    host: "",
    port: "",
    database: "",
    username: "",
    password: ""
  });

  const [backupOptions, setBackupOptions] = useState({
    includeData: true,
    includeSchema: true,
    compressBackup: true,
    backupName: "",
    description: ""
  });

  const handleConnect = async () => {
    // Simulate connection
    setIsConnected(true);
  };

  const handleStartBackup = async () => {
    setIsBackupRunning(true);
    setBackupProgress(0);
    
    // Simulate backup progress
    const interval = setInterval(() => {
      setBackupProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBackupRunning(false);
          setBackupComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="w-5 h-5" />
                <div className="flex items-center space-x-2">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                    <Database className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-xl font-bold text-foreground">BackupDB</span>
                </div>
              </Link>
              <Badge>Backup</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/restore">
                <Button>Restore</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Database Backup</h1>
          <p className="text-muted-foreground">Create a secure backup of your database</p>
        </div>

        <div className="space-y-6">
          {/* Step 1: Database Connection */}
          <Card className={isConnected ? "border-primary/50" : ""}>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {isConnected ? <CheckCircle className="w-5 h-5" /> : <span className="text-sm font-semibold">1</span>}
                </div>
                <div>
                  <CardTitle>Database Connection</CardTitle>
                  <CardDescription>Connect to your database server</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dbType">Database Type</Label>
                  <Select value={connectionForm.dbType} onValueChange={(value) => 
                    setConnectionForm(prev => ({ ...prev, dbType: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select database type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="postgresql">PostgreSQL</SelectItem>
                      <SelectItem value="mysql">MySQL</SelectItem>
                      <SelectItem value="mongodb">MongoDB</SelectItem>
                      <SelectItem value="sqlite">SQLite</SelectItem>
                      <SelectItem value="redis">Redis</SelectItem>
                      <SelectItem value="mariadb">MariaDB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="host">Host</Label>
                  <Input 
                    id="host" 
                    placeholder="localhost" 
                    value={connectionForm.host}
                    onChange={(e) => setConnectionForm(prev => ({ ...prev, host: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="port">Port</Label>
                  <Input 
                    id="port" 
                    placeholder="5432" 
                    value={connectionForm.port}
                    onChange={(e) => setConnectionForm(prev => ({ ...prev, port: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="database">Database Name</Label>
                  <Input 
                    id="database" 
                    placeholder="myapp_production" 
                    value={connectionForm.database}
                    onChange={(e) => setConnectionForm(prev => ({ ...prev, database: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input 
                    id="username" 
                    placeholder="username" 
                    value={connectionForm.username}
                    onChange={(e) => setConnectionForm(prev => ({ ...prev, username: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    value={connectionForm.password}
                    onChange={(e) => setConnectionForm(prev => ({ ...prev, password: e.target.value }))}
                  />
                </div>
              </div>
              {!isConnected && (
                <Button onClick={handleConnect} disabled={!connectionForm.dbType || !connectionForm.host}>
                  Test Connection
                </Button>
              )}
              {isConnected && (
                <div className="flex items-center space-x-2 text-primary">
                  <CheckCircle className="w-5 h-5" />
                  <span>Successfully connected to {connectionForm.dbType} database</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Step 2: Backup Options */}
          <Card className={isConnected ? "" : "opacity-50 pointer-events-none"}>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <span className="text-sm font-semibold">2</span>
                </div>
                <div>
                  <CardTitle>Backup Configuration</CardTitle>
                  <CardDescription>Configure your backup options</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="backupName">Backup Name</Label>
                  <Input 
                    id="backupName" 
                    placeholder="production-backup-2024" 
                    value={backupOptions.backupName}
                    onChange={(e) => setBackupOptions(prev => ({ ...prev, backupName: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Options</Label>
                  <div className="space-y-3 mt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeData" 
                        checked={backupOptions.includeData}
                        onCheckedChange={(checked) => 
                          setBackupOptions(prev => ({ ...prev, includeData: checked as boolean }))
                        }
                      />
                      <Label htmlFor="includeData">Include Data</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="includeSchema" 
                        checked={backupOptions.includeSchema}
                        onCheckedChange={(checked) => 
                          setBackupOptions(prev => ({ ...prev, includeSchema: checked as boolean }))
                        }
                      />
                      <Label htmlFor="includeSchema">Include Schema</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="compressBackup" 
                        checked={backupOptions.compressBackup}
                        onCheckedChange={(checked) => 
                          setBackupOptions(prev => ({ ...prev, compressBackup: checked as boolean }))
                        }
                      />
                      <Label htmlFor="compressBackup">Compress Backup</Label>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea 
                  id="description" 
                  placeholder="Backup before major update..." 
                  value={backupOptions.description}
                  onChange={(e) => setBackupOptions(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Run Backup */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <span className="text-sm font-semibold">3</span>
                </div>
                <div>
                  <CardTitle>Execute Backup</CardTitle>
                  <CardDescription>Start the backup process</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isBackupRunning && !backupComplete && (
                <Button 
                  onClick={handleStartBackup} 
                  disabled={!isConnected || !backupOptions.backupName}
                  className="w-full"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Backup
                </Button>
              )}

              {isBackupRunning && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span>Backing up database... {backupProgress}%</span>
                  </div>
                  <Progress value={backupProgress} className="w-full" />
                </div>
              )}

              {backupComplete && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-primary">
                    <CheckCircle className="w-5 h-5" />
                    <span>Backup completed successfully!</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button>
                      <Download className="w-4 h-4 mr-2" />
                      Download Backup
                    </Button>
                    <Button className="border" onClick={() => {
                      setBackupComplete(false);
                      setBackupProgress(0);
                    }}>
                      Create Another Backup
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
