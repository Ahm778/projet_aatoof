import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Calendar } from "lucide-react";

const Reports = () => {
  const reports = [
    {
      id: 1,
      title: "Rapport Quotidien - 15/03/2024",
      date: "15/03/2024",
      type: "Quotidien",
      status: "Disponible",
    },
    {
      id: 2,
      title: "Rapport Hebdomadaire - Semaine 11",
      date: "14/03/2024",
      type: "Hebdomadaire",
      status: "Disponible",
    },
    {
      id: 3,
      title: "Analyse ECG Complète - Mars 2024",
      date: "10/03/2024",
      type: "Analyse",
      status: "Disponible",
    },
    {
      id: 4,
      title: "Rapport Mensuel - Février 2024",
      date: "01/03/2024",
      type: "Mensuel",
      status: "Disponible",
    },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rapports Médicaux</h1>
          <p className="text-muted-foreground mt-1">Historique et exports</p>
        </div>
        <Button>
          <Calendar className="h-4 w-4 mr-2" />
          Générer Nouveau Rapport
        </Button>
      </div>

      <div className="grid gap-6">
        {reports.map((report) => (
          <Card key={report.id} className="shadow-card hover:shadow-medical transition-shadow">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{report.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Généré le {report.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary">{report.type}</Badge>
                <Badge variant="outline" className="text-success border-success">
                  {report.status}
                </Badge>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-medical">
        <CardHeader>
          <CardTitle>Options d'Export</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Format PDF
            </Button>
            <Button variant="outline" className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Format Excel
            </Button>
            <Button variant="outline" className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Format MATLAB
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
