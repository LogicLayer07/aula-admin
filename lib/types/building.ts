export interface Building {
  id: string;
  name: string;
  address: string;
  description: string | null;
  image_url: string | null;
  year_built: number | null;
  earlier_use: string | null;
  submitter_name: string;
  submitter_email: string;
  is_owner: boolean | null;
  owner_wishes: string | null;
  lat: number;
  lng: number;
  created_at: string;
  updated_at: string | null;
}

