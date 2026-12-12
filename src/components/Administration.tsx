import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, Settings, Download, Upload, FileSpreadsheet, FileText, Users, BarChart3, Mail, CreditCard, Calendar, Briefcase, Shield, ClipboardList, Baby, Globe, Megaphone } from "lucide-react";
import { MarketingModule } from "@/components/MarketingModule";
import { AdminPanel } from "@/components/AdminPanel";
import { InstructionsEditor } from "@/components/InstructionsEditor";
import { OrganizationsManagement } from "@/components/OrganizationsManagement";
import { UserManagementEnhanced } from "@/components/UserManagementEnhanced";
import { AccessRequestsManagement } from "@/components/AccessRequestsManagement";
import { RegistrationApprovalSettings } from "@/components/RegistrationApprovalSettings";
import { ContactRequestsPanel } from "@/components/ContactRequestsPanel";
import { CaptchaSettings } from "@/components/CaptchaSettings";
import { CommercialOfferRequestsManagement } from "@/components/CommercialOfferRequestsManagement";
import { AdminStatisticsPanel } from "@/components/AdminStatisticsPanel";
import { SchoolYearsManagement } from "@/components/SchoolYearsManagement";
import { EmailLogsPanel } from "@/components/EmailLogsPanel";
import { AuthLogsPanel } from "@/components/AuthLogsPanel";
import { ChangeHistoryPanel } from "@/components/ChangeHistoryPanel";
import { SubscriptionsManagement } from "@/components/SubscriptionsManagement";
import { PaymentLogsPanel } from "@/components/PaymentLogsPanel";
import { SubscriptionsDashboard } from "@/components/SubscriptionsDashboard";
import { ErrorLogsPanel } from "@/components/ErrorLogsPanel";
import { ScheduleSettingsPanel } from "@/components/ScheduleSettingsPanel";
import { PositionsRolesPanel } from "@/components/PositionsRolesPanel";
import { OrganizationAdminManagement } from "@/components/OrganizationAdminManagement";
import { SpecialistWorkloadReport } from "@/components/SpecialistWorkloadReport";
import { SessionNotificationsPanel } from "@/components/SessionNotificationsPanel";
import { ParentTestsManagement } from "@/components/ParentTestsManagement";
import { ParentChildrenManagement } from "@/components/ParentChildrenManagement";
import { SystemHealthPanel } from "@/components/SystemHealthPanel";
import { SiteAnalyticsPanel } from "@/components/SiteAnalyticsPanel";
import { BlogManagement } from "@/components/BlogManagement";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef } from "react";
import {
  exportOrganizationsTemplate,
  exportOrganizationsData,
  importOrganizationsFromXLS,
  exportProtocolChecklistTemplate,
  exportProtocolChecklistData,
  importProtocolChecklistFromXLS
} from "@/utils/xlsUtils";

interface AdministrationProps {
  activeSubTab?: string;
}

export const Administration = ({ activeSubTab = "access-requests" }: AdministrationProps) => {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const orgFileInputRef = useRef<HTMLInputElement>(null);
  const checklistFileInputRef = useRef<HTMLInputElement>(null);

  const handleExportOrgTemplate = () => {
    try {
      exportOrganizationsTemplate();
      toast({
        title: "Шаблон экспортирован",
        description: "Шаблон для организаций успешно скачан"
      });
    } catch (error) {
      toast({
        title: "Ошибка экспорта",
        description: "Не удалось экспортировать шаблон",
        variant: "destructive"
      });
    }
  };

  const handleExportOrgData = async () => {
    setIsExporting(true);
    try {
      await exportOrganizationsData();
      toast({
        title: "Данные экспортированы",
        description: "Все данные организаций успешно экспортированы"
      });
    } catch (error) {
      toast({
        title: "Ошибка экспорта",
        description: "Не удалось экспортировать данные",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportOrgData = async (file: File) => {
    setIsImporting(true);
    try {
      const count = await importOrganizationsFromXLS(file);
      toast({
        title: "Данные импортированы",
        description: `Успешно импортировано ${count} организаций`
      });
    } catch (error) {
      toast({
        title: "Ошибка импорта",
        description: "Не удалось импортировать данные. Проверьте формат файла.",
        variant: "destructive"
      });
    } finally {
      setIsImporting(false);
    }
  };

  const handleExportChecklistTemplate = () => {
    try {
      exportProtocolChecklistTemplate();
      toast({
        title: "Шаблон экспортирован",
        description: "Шаблон для чеклиста протокола успешно скачан"
      });
    } catch (error) {
      toast({
        title: "Ошибка экспорта",
        description: "Не удалось экспортировать шаблон",
        variant: "destructive"
      });
    }
  };

  const handleExportChecklistData = async () => {
    setIsExporting(true);
    try {
      await exportProtocolChecklistData();
      toast({
        title: "Данные экспортированы",
        description: "Все данные чеклиста протокола успешно экспортированы"
      });
    } catch (error) {
      toast({
        title: "Ошибка экспорта",
        description: "Не удалось экспортировать данные",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportChecklistData = async (file: File) => {
    setIsImporting(true);
    try {
      const count = await importProtocolChecklistFromXLS(file);
      toast({
        title: "Данные импортированы",
        description: `Успешно импортировано ${count} элементов чеклиста`
      });
    } catch (error) {
      toast({
        title: "Ошибка импорта",
        description: "Не удалось импортировать данные. Проверьте формат файла.",
        variant: "destructive"
      });
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-4">
          Администрирование системы
        </h2>
        <p className="text-muted-foreground">
          Управление организациями, настройка чеклистов протокола ППк и редактирование инструкций
        </p>
      </div>

      {activeSubTab === "access-requests" && (
        <div className="space-y-6">
          <RegistrationApprovalSettings />
          <ContactRequestsPanel />
          <CaptchaSettings />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Заявки на доступ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Рассмотрение и одобрение заявок пользователей на получение доступа к системе
              </p>
            </CardContent>
          </Card>
          <AccessRequestsManagement />
        </div>
      )}

      {activeSubTab === "users" && (
        <div className="space-y-6">
          <UserManagementEnhanced />
        </div>
      )}

      {activeSubTab === "organizations" && (
        <div className="space-y-6">
          <Card>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Просмотр, добавление и редактирование образовательных организаций в системе
              </p>
              
              {/* Export/Import buttons for Organizations */}
              <div className="flex flex-wrap gap-3 border-t pt-4">
                <Button
                  variant="outline"
                  onClick={handleExportOrgTemplate}
                  className="flex items-center gap-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Скачать шаблон XLS
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleExportOrgData}
                  disabled={isExporting}
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  {isExporting ? 'Экспорт...' : 'Экспортировать все данные'}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => orgFileInputRef.current?.click()}
                  disabled={isImporting}
                  className="flex items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  {isImporting ? 'Импорт...' : 'Импортировать из XLS'}
                </Button>
                
                <input
                  ref={orgFileInputRef}
                  type="file"
                  accept=".xlsx,.xls"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleImportOrgData(file);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>
          <OrganizationsManagement />
        </div>
      )}

      {activeSubTab === "checklist" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Управление чеклистом протокола
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Настройка элементов чеклиста для различных уровней образования
              </p>
              
              {/* Export/Import buttons for Protocol Checklist */}
              <div className="flex flex-wrap gap-3 border-t pt-4">
                <Button
                  variant="outline"
                  onClick={handleExportChecklistTemplate}
                  className="flex items-center gap-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Скачать шаблон XLS
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleExportChecklistData}
                  disabled={isExporting}
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  {isExporting ? 'Экспорт...' : 'Экспортировать все данные'}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => checklistFileInputRef.current?.click()}
                  disabled={isImporting}
                  className="flex items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  {isImporting ? 'Импорт...' : 'Импортировать из XLS'}
                </Button>
                
                <input
                  ref={checklistFileInputRef}
                  type="file"
                  accept=".xlsx,.xls"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleImportChecklistData(file);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>
          <AdminPanel />
        </div>
      )}

      {activeSubTab === "instructions" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Управление инструкциями
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Создание, редактирование и управление пользовательскими инструкциями для отображения в разделе "Инструкции"
              </p>
            </CardContent>
          </Card>
          <InstructionsEditor />
        </div>
      )}

      {activeSubTab === "statistics" && (
        <div className="space-y-6">
          <AdminStatisticsPanel />
        </div>
      )}

      {activeSubTab === "system-health" && (
        <div className="space-y-6">
          <SystemHealthPanel />
        </div>
      )}

      {activeSubTab === "school-years" && (
        <div className="space-y-6">
          <SchoolYearsManagement />
        </div>
      )}

      {activeSubTab === "email-logs" && (
        <div className="space-y-6">
          <EmailLogsPanel />
        </div>
      )}

      {activeSubTab === "auth-logs" && (
        <div className="space-y-6">
          <AuthLogsPanel />
        </div>
      )}

      {activeSubTab === "change-history" && (
        <div className="space-y-6">
          <ChangeHistoryPanel />
        </div>
      )}

      {activeSubTab === "subscriptions" && (
        <div className="space-y-6">
          <SubscriptionsManagement />
        </div>
      )}

      {activeSubTab === "payment-logs" && (
        <div className="space-y-6">
          <PaymentLogsPanel />
        </div>
      )}

      {activeSubTab === "analytics" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Аналитика подписок
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Статистика платежей, конверсии и динамика подписок
              </p>
            </CardContent>
          </Card>
          <SubscriptionsDashboard />
        </div>
      )}

      {activeSubTab === "site-analytics" && (
        <div className="space-y-6">
          <SiteAnalyticsPanel />
        </div>
      )}

      {activeSubTab === "blog" && (
        <div className="space-y-6">
          <BlogManagement />
        </div>
      )}

      {activeSubTab === "commercial-offers" && (
        <div className="space-y-6">
          <CommercialOfferRequestsManagement />
        </div>
      )}

      {activeSubTab === "error-logs" && (
        <div className="space-y-6">
          <ErrorLogsPanel />
        </div>
      )}

      {activeSubTab === "schedule" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Настройки расписания
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Управление нагрузкой специалистов и продолжительностью занятий
              </p>
            </CardContent>
          </Card>
          <ScheduleSettingsPanel />
        </div>
      )}

      {activeSubTab === "positions-roles" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Должности и типы пользователей
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Управление должностями специалистов и просмотр типов пользователей (ролей)
              </p>
            </CardContent>
          </Card>
          <PositionsRolesPanel />
        </div>
      )}

      {activeSubTab === "org-admins" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Администраторы организаций
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Назначение роли "Администратор организации" пользователям для управления детьми и ставками
              </p>
            </CardContent>
          </Card>
          <OrganizationAdminManagement />
        </div>
      )}

      {activeSubTab === "workload-report" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Отчёт по загрузке специалистов
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Анализ нагрузки специалистов с учётом ставок и проведённых занятий
              </p>
            </CardContent>
          </Card>
          <SpecialistWorkloadReport />
        </div>
      )}

      {activeSubTab === "session-notifications" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Уведомления о занятиях
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Отправка email-уведомлений родителям о предстоящих занятиях
              </p>
            </CardContent>
          </Card>
          <SessionNotificationsPanel />
        </div>
      )}

      {activeSubTab === "parent-tests" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Тесты для родителей
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Управление тестами и вопросами для кабинета родителя
              </p>
            </CardContent>
          </Card>
          <ParentTestsManagement />
        </div>
      )}

      {activeSubTab === "parent-children" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Baby className="h-5 w-5" />
                Родители и дети
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Просмотр родителей и детей, зарегистрированных через кабинет родителя
              </p>
            </CardContent>
          </Card>
          <ParentChildrenManagement />
        </div>
      )}

      {activeSubTab === "marketing" && (
        <div className="space-y-6">
          <MarketingModule />
        </div>
      )}
    </div>
  );
};