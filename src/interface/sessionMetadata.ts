export interface SessionMetadata {
  userId?:    string;
  channel?:   'web' | 'mobile' | 'phone';
  region?:    string;
  tags?:      string[];
  clientIp?:  string;
};