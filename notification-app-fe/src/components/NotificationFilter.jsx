import { ToggleButton, ToggleButtonGroup } from "@mui/material";
const filters = ["All", "Placement", "Result", "Event"];
export function NotificationFilter({ value, onChange }) {
  return(
    <ToggleButtonGroup
      value={value}
      exclusive
      onChange={(e, newValue) => onChange(newValue)}
      size="small"
      sx={{
        display: "flex",
        gap: 1,
        flexWrap: "wrap",
      }}
    >
      {filters.map((type) => (
        <ToggleButton
          key={type}
          value={type}
          sx={{
            textTransform: "none",
            px: 2.5,
            py: 0.8,
            borderRadius: "20px",
            fontWeight: 600,
            border: "1px solid #1976d2",
            transition: "0.3s",
            "&:hover": {
              backgroundColor: "#e3f2fd",
            },
            "&.Mui-selected": {
              backgroundColor: "#1976d2",
              color: "#fff",
            },
            "&.Mui-selected:hover": {
              backgroundColor: "#1565c0",
            },
          }}
        >
          {type}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}