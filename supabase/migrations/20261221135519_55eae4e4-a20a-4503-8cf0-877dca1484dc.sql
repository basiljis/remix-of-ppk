DROP POLICY IF EXISTS "Organization addresses are viewable by everyone" ON public.organization_addresses;
CREATE POLICY "Public can view published organization addresses"
  ON public.organization_addresses
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_addresses.organization_id
        AND o.is_published = true
    )
  );
CREATE POLICY "Members and admins can view organization addresses"
  ON public.organization_addresses
  FOR SELECT
  TO authenticated
  USING (
    organization_id = public.get_user_organization_id(auth.uid())
    OR public.has_role(auth.uid(), 'admin'::app_role)
  );

DROP POLICY IF EXISTS "Organization reorganizations are viewable by everyone" ON public.organization_reorganizations;
CREATE POLICY "Public can view published organization reorganizations"
  ON public.organization_reorganizations
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organizations o
      WHERE o.id = organization_reorganizations.organization_id
        AND o.is_published = true
    )
  );
CREATE POLICY "Members and admins can view organization reorganizations"
  ON public.organization_reorganizations
  FOR SELECT
  TO authenticated
  USING (
    organization_id = public.get_user_organization_id(auth.uid())
    OR public.has_role(auth.uid(), 'admin'::app_role)
  );