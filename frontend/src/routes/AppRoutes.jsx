import DetailErrorBoundary from "../components/ui/DetailErrorBoundary";
import AdminPage from "../pages/admin/AdminPage";
import RecoveryPage from "../pages/auth/RecoveryPage";
import InsightsPage from "../pages/insights/InsightsPage";
import GovernancePage, {PublicPolicies} from "../pages/governance/GovernancePage";
import AiPage from "../pages/ai/AiPage";
import PortalPage from '../pages/portal/PortalPage';
import FollowupPage from '../pages/followup/FollowupPage';
import ConcessionsPage from '../pages/concessions/ConcessionsPage';
import AdministrativePage from '../pages/administrative/AdministrativePage';
import ResourcePage from "../pages/territorial/ResourcePage";
import ResourceForm from "../pages/territorial/ResourceForm";
import ResourceDetail from "../pages/territorial/ResourceDetail";
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";

import RegisterPage from "../pages/auth/RegisterPage";

import DashboardPage from "../pages/dashboard/DashboardPage";

import DashboardLayout from "../components/layout/DashboardLayout";

import SystemStatusPage from "../pages/SystemStatusPage";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />
      <Route path="/recuperar" element={<RecoveryPage key="request" />} />
      <Route path="/restablecer" element={<RecoveryPage key="reset" reset />} />

      <Route path="/politicas" element={<PublicPolicies />} />
      <Route path="/estado" element={<SystemStatusPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route element={<ProtectedRoute roles={["administrador"]} permission="usuarios.gestionar" />}><Route path="/administracion" element={<AdminPage key="admin" />} /></Route>
          <Route element={<ProtectedRoute roles={["administrador","jefatura"]} permission="auditoria.leer" />}><Route path="/auditoria" element={<AdminPage key="audit" audit />} /></Route>
          <Route element={<ProtectedRoute permission="mapas.leer" />}><Route path="/mapas" element={<InsightsPage key="mapa" mode="mapa" />} /></Route>
          <Route element={<ProtectedRoute permission="reportes.leer" />}><Route path="/reportes" element={<InsightsPage key="reportes" mode="reportes" />} /></Route>
          <Route element={<ProtectedRoute permission="perfil.gestionar" />}><Route path="/perfil" element={<GovernancePage key="perfil" />} /></Route>
          <Route element={<ProtectedRoute roles={["administrador"]} permission="gobernanza.gestionar" />}><Route path="/gobernanza" element={<GovernancePage key="gestion" admin />} /></Route>
          <Route element={<ProtectedRoute />}><Route path="/ia" element={<AiPage />} /></Route>
          <Route element={<ProtectedRoute roles={['solicitante']} permission="portal.consultar" />}>
            <Route path="/portal/expedientes" element={<PortalPage key="exp" mode="expedientes" />} />
            <Route path="/portal/expedientes/:id" element={<PortalPage key="detail" mode="detalle" />} />
            <Route path="/portal/requisitos" element={<PortalPage key="req" mode="requisitos" />} />
          </Route>
          <Route element={<ProtectedRoute permission="notificaciones.leer" />}><Route path="/notificaciones" element={<PortalPage key="notif" mode="notificaciones" />} /></Route>
          <Route element={<ProtectedRoute roles={['administrador','funcionario']} permission="expedientes.gestionar" />}><Route path="/portal/gestion" element={<PortalPage key="gestion" mode="gestion" />} /></Route>
          <Route element={<ProtectedRoute permission="censos.leer" />}><Route path="/censos" element={<FollowupPage key="censos-list" resource="censos" mode="list" />} /></Route>
          <Route element={<ProtectedRoute permission="censos.leer" />}><Route path="/censos/:id" element={<FollowupPage key="censos-detail" resource="censos" mode="detail" />} /></Route>
          <Route element={<ProtectedRoute permission="censos.gestionar" />}><Route path="/censos/nuevo" element={<FollowupPage key="censos-new" resource="censos" mode="new" />} /></Route>
          <Route element={<ProtectedRoute permission="censos.gestionar" />}><Route path="/censos/:id/editar" element={<FollowupPage key="censos-edit" resource="censos" mode="edit" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/tecnica" element={<FollowupPage key="tecnica-list" resource="tecnica" mode="list" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/tecnica/:id" element={<FollowupPage key="tecnica-detail" resource="tecnica" mode="detail" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/tecnica/nuevo" element={<FollowupPage key="tecnica-new" resource="tecnica" mode="new" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/tecnica/:id/editar" element={<FollowupPage key="tecnica-edit" resource="tecnica" mode="edit" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/concejo" element={<FollowupPage key="concejo-list" resource="concejo" mode="list" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/concejo/:id" element={<FollowupPage key="concejo-detail" resource="concejo" mode="detail" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/concejo/nuevo" element={<FollowupPage key="concejo-new" resource="concejo" mode="new" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/concejo/:id/editar" element={<FollowupPage key="concejo-edit" resource="concejo" mode="edit" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/planificacion" element={<FollowupPage key="planificacion-list" resource="planificacion" mode="list" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.leer" />}><Route path="/seguimiento/planificacion/:id" element={<FollowupPage key="planificacion-detail" resource="planificacion" mode="detail" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/planificacion/nuevo" element={<FollowupPage key="planificacion-new" resource="planificacion" mode="new" />} /></Route>
          <Route element={<ProtectedRoute permission="seguimiento.gestionar" />}><Route path="/seguimiento/planificacion/:id/editar" element={<FollowupPage key="planificacion-edit" resource="planificacion" mode="edit" />} /></Route>
          <Route element={<ProtectedRoute permission="concesiones.leer" />}><Route path="/concesiones" element={<ConcessionsPage />} /></Route>
          <Route element={<ProtectedRoute permission="expedientes.leer" />}>
            <Route path="/expedientes" element={<AdministrativePage key="expedientes-list" resource="expedientes" />} />
            <Route path="/expedientes/:id" element={<DetailErrorBoundary resource="expedientes"><AdministrativePage key="expedientes-detail" resource="expedientes" mode="detail" /></DetailErrorBoundary>} />
          </Route>
          <Route element={<ProtectedRoute permission="expedientes.gestionar" />}>
            <Route path="/expedientes/nuevo" element={<AdministrativePage key="expedientes-new" resource="expedientes" mode="new" />} />
            <Route path="/expedientes/:id/editar" element={<AdministrativePage key="exp-edit" resource="expedientes" mode="edit" />} />
          </Route>
          <Route element={<ProtectedRoute permission="tramites.leer" />}>
            <Route path="/tramites" element={<AdministrativePage key="tramites-list" resource="tramites" />} />
            <Route path="/tramites/:id" element={<DetailErrorBoundary resource="tramites"><AdministrativePage key="tramites-detail" resource="tramites" mode="detail" /></DetailErrorBoundary>} />
          </Route>
          <Route element={<ProtectedRoute permission="tramites.gestionar" />}>
            <Route path="/tramites/nuevo" element={<AdministrativePage key="tramites-new" resource="tramites" mode="new" />} />
          </Route>

          <Route element={<ProtectedRoute permission="predios.leer" />}>
            <Route path="/predios" element={<ResourcePage key="predios" resource="predios" />} />
            <Route path="/predios/:id" element={<ResourceDetail key="predios" resource="predios" />} />
          </Route>
          <Route element={<ProtectedRoute permission="predios.gestionar" />}>
            <Route path="/predios/nuevo" element={<ResourceForm key="predios-new" resource="predios" />} />
            <Route path="/predios/:id/editar" element={<ResourceForm key="predios-edit" resource="predios" />} />
          </Route>
          <Route element={<ProtectedRoute permission="personas.leer" />}>
            <Route path="/personas" element={<ResourcePage key="personas" resource="personas" />} />
            <Route path="/personas/:id" element={<ResourceDetail key="personas" resource="personas" />} />
          </Route>
          <Route element={<ProtectedRoute permission="personas.gestionar" />}>
            <Route path="/personas/nuevo" element={<ResourceForm key="personas-new" resource="personas" />} />
            <Route path="/personas/:id/editar" element={<ResourceForm key="personas-edit" resource="personas" />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
