DROP POLICY IF EXISTS "Public can view published organization addresses" ON public.organization_addresses;
DROP POLICY IF EXISTS "Members and admins can view organization addresses" ON public.organization_addresses;
CREATE POLICY "Anon can view published organization addresses"
  ON public.organization_addresses
  FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_addresses.organization_id
        AND o.is_published = true
    )
  );
CREATE POLICY "Authenticated can view accessible organization addresses"
  ON public.organization_addresses
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_addresses.organization_id
        AND o.is_published = true
    )
    OR organization_id = public.get_user_organization_id((select auth.uid()))
    OR public.has_role((select auth.uid()), 'admin'::app_role)
  );

DROP POLICY IF EXISTS "Public can view published organization reorganizations" ON public.organization_reorganizations;
DROP POLICY IF EXISTS "Members and admins can view organization reorganizations" ON public.organization_reorganizations;
CREATE POLICY "Anon can view published organization reorganizations"
  ON public.organization_reorganizations
  FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_reorganizations.organization_id
        AND o.is_published = true
    )
  );
CREATE POLICY "Authenticated can view accessible organization reorganizations"
  ON public.organization_reorganizations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_reorganizations.organization_id
        AND o.is_published = true
    )
    OR organization_id = public.get_user_organization_id((select auth.uid()))
    OR public.has_role((select auth.uid()), 'admin'::app_role)
  );