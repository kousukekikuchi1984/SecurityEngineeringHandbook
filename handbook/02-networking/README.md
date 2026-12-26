# 02 通信経路とネットワーク

目標は「通信相手と観測できる範囲を区間ごとに示す」です。[構成B](../../architectures/B.md)を手元に置いてください。

先に読む章　[00 守る対象と設計原則](../../handbook/00-fundamentals/README.md)

上から順に読みます。Technical Review は技術レビュー中です。最後に[章末演習](../../exercises/part-2.md)で理解を確かめます。

| ID | タイトル | 概要 | 前提ID | 到達目標 | 節目 | 状態 |
| --- | --- | --- | --- | --- | --- | --- |
| NET-001 | [層と隣接通信](NET-001.md) | OSI参照モデル、TCP/IP、Ethernet、ARP | FUND-008 | 宛先の種類を層ごとに分ける | M3 | Technical Review |
| NET-002 | [経路の選択](NET-002.md) | IP、DHCP、ルーティング、NAT、ICMP | NET-001 | アドレスが変わる区間を描く | M3 | Technical Review |
| NET-003 | [配送の性質](NET-003.md) | TCPとUDP、再送と順序 | NET-002 | アプリが補う保証を挙げる | M3 | Technical Review |
| NET-004 | [名前解決](NET-004.md) | DNSの問い合わせとキャッシュ | NET-003 | 回答を信用する箇所を示す | M3 | Technical Review |
| NET-005 | [HTTPの往復](NET-005.md) | 要求、応答、ヘッダー、キャッシュ | NET-004 | 機密情報の通過点を示す | M3 | Technical Review |
| NET-006 | [中継と終端](NET-006.md) | プロキシ、リバースプロキシ、負荷分散とHTTPS | NET-005 | TLSの終端と再接続を区別する | M3 | Technical Review |
| NET-007 | [多重化と通信方式](NET-007.md) | HTTP/2、HTTP/3、QUIC | NET-006 | 接続とストリームの障害範囲を比べる | M3 | Technical Review |
| NET-008 | [通信の制限](NET-008.md) | 盗聴、改ざん、なりすましとFirewall、VPN、分割 | NET-007 | 許可経路と保護の限界を記す | M3 | Technical Review |
| NET-009 | [通信量と可用性](NET-009.md) | DoS、DDoSと資源の上限 | NET-008 | 飽和を検知する指標を選ぶ | M3 | Technical Review |

[全体目次](../../CURRICULUM.md) · 章を移動　[01 コンピュータとOS](../../handbook/01-operating-systems/README.md) · [03 暗号技術の使い方](../../handbook/03-cryptography/README.md)
