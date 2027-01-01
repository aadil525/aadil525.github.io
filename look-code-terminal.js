stage({ name: "Code terminal", fps: 9,
  still(p, w, h, random) {
    p.fillStyle = "#101412"; p.fillRect(0, 0, w, h);
    const LINES = ["interface GigabitEthernet0/1", " ip address 10.0.1.1 255.255.255.0", " ip ospf 1 area 0", "router bgp 65010", " neighbor 192.0.2.1 remote-as 65020", "aws ec2 describe-vpcs --region ap-south-1", "$ dig +short app.example.com", "$ traceroute 192.0.2.44", "crypto ikev2 proposal AWS", " encryption aes-cbc-256", "access-list OUTSIDE deny ip any any", "for route in table.routes:", "    if route.state == 'blackhole':", "        alert(route.destination)", "resource \"aws_vpc\" \"main\" {", "  cidr_block = \"10.0.0.0/16\"", "}", "$ tcpdump -ni eth0 port 443", "show ip bgp summary", "switchport access vlan 10"];
    const wide = 350, size = 12.5; p.font = `${size}px 'JetBrains Mono', monospace`; p.textBaseline = "top";
    for (let x = 14, c = 0; x < w; x += wide, c++) for (let y = 12, r = 0; y < h; y += 21, r++) { if (random() < .12) continue; p.fillStyle = random() < .12 ? "#3c5444" : "#26332b"; p.fillText(LINES[(r + c * 7) % LINES.length], x, y); }
    const step = 27; return { step, drops: Array.from({ length: Math.ceil(w / step) }, () => ({ at: random() * 90, speed: 2 + random() * 3, long: 7 + random() * 11, on: random() < .55 })) };
  },
  tick(p, w, h, t, { step, drops }) {
    const row = 19, rows = h / row, marks = "01AF7E3C9B<>/:{}[]=+#"; p.font = "600 14px 'JetBrains Mono', monospace"; p.textBaseline = "top";
    drops.forEach((d, c) => { if (!d.on) return; const head = Math.floor((d.at + t * d.speed) % (rows + 34));
      for (let k = 0; k < d.long; k++) { const r = head - k; if (r < 0 || r > rows) continue; p.globalAlpha = (1 - k / d.long) * .5; p.fillStyle = k ? "#5f8568" : "#a3c2aa"; p.fillText(marks[(r * 7 + c * 13) % marks.length], c * step + 6, r * row); } });
    p.globalAlpha = 1;
  } });
