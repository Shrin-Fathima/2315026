import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";
export function NotificationCard({ notification }) {
  return(
    <Card>
      <CardContent>
        <Stack spacing={1}>
          <Chip
            label={notification.Type||notification.type}
            color="primary"
            size="small"
            sx={{ width:"fit-content"}}
          />
          <Typography variant="body1" fontWeight="bold">
            {notification.Message||notification.message}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {notification.Timestamp||notification.timestamp}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}