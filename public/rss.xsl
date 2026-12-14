<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>RSS · <xsl:value-of select="/rss/channel/title"/></title>
        <style>
          body{margin:0;background:#fff;color:#161412;font-family:Georgia,"Times New Roman",serif}
          .top{background:#161412;color:#fff;font:600 13px Arial,sans-serif;padding:10px 20px}
          .wrap{max-width:760px;margin:0 auto;padding:24px 20px 48px}
          h1{font-size:36px;margin:0;font-weight:900;text-transform:uppercase;letter-spacing:-.5px}
          .nota{background:#F7F5F0;border-left:4px solid #A6321C;padding:12px 16px;margin:18px 0 28px;font:15px/1.5 Arial,sans-serif;color:#3A3631}
          .nota code{background:#fff;padding:2px 6px;border:1px solid #D9D4CA}
          article{border-top:1px solid #D9D4CA;padding:16px 0}
          .meta{font:12px Arial,sans-serif;color:#57524B;margin:0 0 4px}
          .meta b{color:#A6321C}
          h2{font-size:22px;line-height:1.2;margin:0}
          h2 a{color:#161412;text-decoration:none}
          h2 a:hover{text-decoration:underline}
          p.bajada{margin:6px 0 0;font-size:16px;line-height:1.45;color:#3A3631}
          a.volver{color:#A6321C;font:600 14px Arial,sans-serif}
        </style>
      </head>
      <body>
        <div class="top">Canal RSS de Tribuna Mochica</div>
        <div class="wrap">
          <h1>Tribuna Mochica</h1>
          <div class="nota">
            Esta es la dirección para seguir las noticias en una aplicación lectora de RSS (Feedly, Inoreader u otra).
            Copia este enlace en tu lector: <code>https://www.tribunamochica.com/rss.xml</code>
          </div>
          <xsl:for-each select="/rss/channel/item">
            <article>
              <p class="meta"><b><xsl:value-of select="category"/></b> · <xsl:value-of select="substring(pubDate, 6, 11)"/></p>
              <h2><a href="{link}"><xsl:value-of select="title"/></a></h2>
              <xsl:if test="string-length(description) &gt; 0">
                <p class="bajada"><xsl:value-of select="description"/></p>
              </xsl:if>
            </article>
          </xsl:for-each>
          <p><a class="volver" href="/">Ir a la portada de Tribuna Mochica</a></p>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
