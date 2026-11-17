export interface CharacterCardProps {
  name: string;
  image?: string;
  onClick?: () => void;
}
export interface Issue {
  id: number;
  name: string;
  cover_date: string;
  image?: {
    thumb_url?: string;
    medium_url?: string;
  };
  issue_number?: string;
}
export interface IssueCardProps {
  issue: Issue;
}
export interface Character {
  publisher?:{
    name: string;
  };
  id: number;
  name: string;
  image?: {
    thumb_url?: string;
    medium_url?: string;
  };
  deck: string;
  api_detail_url: string;
  issue_credits?: IssueCredit[];
}

export interface IssueCredit {
  id: number;
  name: string;
}

export interface Universe {
  name: string;
  startYear: number;
  endYear: number | null;
}

export type GroupedIssues = Record<string, Issue[]>;

export interface HeaderProps{
  searchValue: string;
  onSearchChange: (value: string) => void; 
  showSearch?: boolean 
}
