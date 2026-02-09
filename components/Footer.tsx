import {Container, Divider, Typography} from "@mui/material";
import GoogleAd from "./GoogleAd";

export default function Footer() {
  return (
    <Container maxWidth="xl" component="footer" sx={{ pt: 2, pb: 3 }}>
      <Divider variant="fullWidth" role="separator" />
      <div style={{ padding: 20 }}>
        <GoogleAd
          style={{ display: 'block' }}
          googleAdId="ca-pub-3253159471656308"
          format="autorelaxed"
          slot="1185564246"
        />
      </div>
      <Typography component="div">
        Another ieb Project &middot; {' '}
        GitHub: <a href="https://github.com/iebb/F1Manager-Calc" target="_blank" rel="noopener noreferrer">iebb/F1Manager-Calc</a> &middot; {' '}
        Contact: <a href="https://twitter.com/CyberHono" target="_blank" rel="noopener noreferrer">@CyberHono</a>
      </Typography>
      <Typography sx={{ color: "#777", fontSize: 12, pt: 3 }} component="div">
        This website is unofficial and is not associated in any way with the Formula 1 companies. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX and related marks are trade marks of Formula One Licensing B.V.
      </Typography>
    </Container>
  )
}