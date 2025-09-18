import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Alert, AlertDescription } from "../components/ui/alert";
import { 
  Database, 
  Upload, 
  FileUp, 
  CheckCircle,
  AlertTriangle,
  Loader2,
  ArrowLeft,
  Play,
  Info
} from "lucide-react";

export default function Restore() {
  const [backupFile, setBackupFile] = useState<File | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isRestoreRunning, setIsRestoreRunning] = useState(false);
  const [restoreProgress, setRestoreProgress] = useState(0);
  const [restoreComplete, setRestoreComplete] = useState(false);

  const [connectionForm, setConnectionForm] = useState({
    dbType: "",
    host: "",
    port: "",
    database: "",
    username: "",
    password: ""
  });

  const [restoreOptions, setRestoreOptions] = useState({
    dropExisting: false,
    ignoreDuplicates: true,
    verifyData: true
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setBackupFile(file);
    }
  };

  const handleConnect = async () => {
    setIsConnected(true);
  };

  const handleStartRestore = async () => {
    setIsRestoreRunning(true);
    setRestoreProgress(0);
    
    // Simulate restore progress
    const interval = setInterval(() => {
      setRestoreProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRestoreRunning(false);
          setRestoreComplete(true);
          return 100;
        }
        return prev + 8;
      });
    }, 600);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
              <Badge >Restore</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/backup">
                <Button>Backup</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Database Restore</h1>
          <p className="text-muted-foreground">Restore your database from a backup file</p>
        </div>

        <div className="space-y-6">
          {/* Step 1: Upload Backup File */}
          <Card className={backupFile ? "border-primary/50" : ""}>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  backupFile ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {backupFile ? <CheckCircle className="w-5 h-5" /> : <span className="text-sm font-semibold">1</span>}
                </div>
                <div>
                  <CardTitle>Upload Backup File</CardTitle>
                  <CardDescription>Select your database backup file</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <FileUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Drop your backup file here, or click to browse
                  </p>
                  <Input
                    type="file"
                    accept=".sql,.dump,.backup,.gz,.tar,.zip"
                    onChange={handleFileUpload}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground">
                    Supports: .sql, .dump, .backup, .gz, .tar, .zip
                  </p>
                </div>
              </div>
              
              {backupFile && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{backupFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Size: {formatFileSize(backupFile.size)} • 
                        Modified: {new Date(backupFile.lastModified).toLocaleDateString()}
                      </p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Step 2: Database Connection */}
          <Card className={isConnected ? "border-primary/50" : backupFile ? "" : "opacity-50 pointer-events-none"}>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {isConnected ? <CheckCircle className="w-5 h-5" /> : <span className="text-sm font-semibold">2</span>}
                </div>
                <div>
                  <CardTitle>Target Database</CardTitle>
                  <CardDescription>Connect to the database you want to restore to</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Make sure the target database type matches your backup file format.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dbType">Database Type</Label>
                  <Select value={connectionForm.dbType} onValueChange={(value: any) => 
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
                    placeholder="myapp_staging" 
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

          {/* Step 3: Restore Options */}
          <Card className={isConnected ? "" : "opacity-50 pointer-events-none"}>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <span className="text-sm font-semibold">3</span>
                </div>
                <div>
                  <CardTitle>Restore Options</CardTitle>
                  <CardDescription>Configure restore behavior</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-800 dark:text-orange-200">
                  <strong>Warning:</strong> Restoring will modify your target database. 
                  Make sure you have a backup of the current data if needed.
                </AlertDescription>
              </Alert>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="dropExisting" 
                    checked={restoreOptions.dropExisting}
                    onCheckedChange={(checked: boolean) => 
                      setRestoreOptions(prev => ({ ...prev, dropExisting: checked as boolean }))
                    }
                  />
                  <Label htmlFor="dropExisting" className="text-sm">
                    Drop existing tables before restore
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="ignoreDuplicates" 
                    checked={restoreOptions.ignoreDuplicates}
                    onCheckedChange={(checked: boolean) => 
                      setRestoreOptions(prev => ({ ...prev, ignoreDuplicates: checked as boolean }))
                    }
                  />
                  <Label htmlFor="ignoreDuplicates" className="text-sm">
                    Ignore duplicate key errors
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="verifyData" 
                    checked={restoreOptions.verifyData}
                    onCheckedChange={(checked: boolean) => 
                      setRestoreOptions(prev => ({ ...prev, verifyData: checked as boolean }))
                    }
                  />
                  <Label htmlFor="verifyData" className="text-sm">
                    Verify data integrity after restore
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 4: Execute Restore */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  isConnected ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <span className="text-sm font-semibold">4</span>
                </div>
                <div>
                  <CardTitle>Execute Restore</CardTitle>
                  <CardDescription>Start the restore process</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isRestoreRunning && !restoreComplete && (
                <Button 
                  onClick={handleStartRestore} 
                  disabled={!isConnected || !backupFile}
                  className="w-full"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Restore
                </Button>
              )}

              {isRestoreRunning && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span>Restoring database... {restoreProgress}%</span>
                  </div>
                  <Progress value={restoreProgress} className="w-full" />
                </div>
              )}

              {restoreComplete && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-primary">
                    <CheckCircle className="w-5 h-5" />
                    <span>Database restored successfully!</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button className="border" onClick={() => {
                      setRestoreComplete(false);
                      setRestoreProgress(0);
                      setBackupFile(null);
                      setIsConnected(false);
                    }}>
                      Restore Another Database
                    </Button>
                    <Link to="/backup">
                      <Button>
                        Create New Backup
                      </Button>
                    </Link>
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
