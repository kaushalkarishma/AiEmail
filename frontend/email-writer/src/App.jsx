import { useState } from 'react';
import { 
  Box, Button, CircularProgress, Container, FormControl, 
  InputLabel, MenuItem, Select, TextField, Typography, 
  Paper, Divider, IconButton, InputAdornment 
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone 
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (error) {
      setError('Failed to generate email reply. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedReply);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      py: 8 
    }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Box display="flex" alignItems="center" gap={1} mb={3}>
            <SmartToyIcon color="primary" fontSize="large" />
            <Typography variant='h4' component="h1" fontWeight="700" color="primary.main">
              Email AI
            </Typography>
          </Box>
          
          <Typography variant="body2" color="text.secondary" mb={3}>
            Paste the email you received and choose a tone to generate a perfect response.
          </Typography>

          <TextField 
            fullWidth
            multiline
            rows={5}
            variant='outlined'
            label="Original Email Content"
            placeholder="What did the sender say?"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Response Tone</InputLabel>
            <Select
              value={tone}
              label="Response Tone"
              onChange={(e) => setTone(e.target.value)}
            >
              <MenuItem value="">Default</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant='contained'
            size="large"
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            fullWidth
            sx={{ py: 1.5, fontWeight: 'bold', textTransform: 'none', fontSize: '1.1rem' }}
          >
            {loading ? <CircularProgress size={26} color="inherit" /> : "Generate Smart Reply"}
          </Button>

          {error && (
            <Typography color='error' textAlign="center" sx={{ mt: 2, fontSize: '0.9rem' }}>
              {error}
            </Typography>
          )}

          {generatedReply && (
            <Box sx={{ mt: 4 }}>
              <Divider sx={{ mb: 3 }} />
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant='h6' fontWeight="600">
                  Suggested Reply
                </Typography>
                <IconButton onClick={copyToClipboard} color="primary" title="Copy to clipboard">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Box>
              
              <TextField
                fullWidth
                multiline
                rows={6}
                variant='filled'
                value={generatedReply}
                InputProps={{ 
                  readOnly: true,
                  disableUnderline: true,
                  sx: { borderRadius: 2, bgcolor: '#f9f9f9' }
                }}
              />
            </Box> 
          )}
        </Paper>
      </Container>
    </Box>
  );
}

export default App;