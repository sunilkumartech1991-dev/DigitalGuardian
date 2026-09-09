package `in`.digitalfraudsafe.guardian.ui.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.res.stringResource
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.data.api.CheckResponse
import `in`.digitalfraudsafe.guardian.domain.CheckTool
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlueDark
import `in`.digitalfraudsafe.guardian.ui.theme.DgBorder
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import `in`.digitalfraudsafe.guardian.ui.theme.DgMuted
import `in`.digitalfraudsafe.guardian.ui.theme.DgNavy
import `in`.digitalfraudsafe.guardian.ui.theme.DgSurface
import `in`.digitalfraudsafe.guardian.ui.theme.DgViolet
import `in`.digitalfraudsafe.guardian.ui.theme.riskColor
import `in`.digitalfraudsafe.guardian.ui.theme.riskLabel
import `in`.digitalfraudsafe.guardian.ui.util.toolString

@Composable
fun DgPrimaryButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
) {
    Button(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier
            .fillMaxWidth()
            .drawBehind {
                if (enabled) {
                    drawRoundRect(
                        brush = Brush.radialGradient(
                            colors = listOf(DgBlue.copy(alpha = 0.35f), Color.Transparent),
                            center = Offset(size.width / 2f, size.height),
                            radius = size.width * 0.6f,
                        ),
                        cornerRadius = androidx.compose.ui.geometry.CornerRadius(14.dp.toPx()),
                    )
                }
            },
        shape = RoundedCornerShape(14.dp),
        colors = ButtonDefaults.buttonColors(containerColor = Color.Transparent),
        elevation = ButtonDefaults.buttonElevation(defaultElevation = 4.dp),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(0.dp),
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    brush = Brush.horizontalGradient(listOf(DgBlue, DgIndigo)),
                    shape = RoundedCornerShape(14.dp),
                )
                .padding(vertical = 14.dp),
            contentAlignment = Alignment.Center,
        ) {
            Text(text, fontWeight = FontWeight.SemiBold, color = Color.White)
        }
    }
}

@Composable
fun DgSecondaryButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    OutlinedButton(
        onClick = onClick,
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(14.dp),
    ) {
        Text(text, modifier = Modifier.padding(vertical = 4.dp))
    }
}

@Composable
fun DgHeroHeader(
    title: String,
    subtitle: String,
    modifier: Modifier = Modifier,
) {
    val infiniteTransition = rememberInfiniteTransition(label = "heroPulse")
    val glowAlpha by infiniteTransition.animateFloat(
        initialValue = 0.25f,
        targetValue = 0.55f,
        animationSpec = infiniteRepeatable(
            animation = tween(2400, easing = LinearEasing),
            repeatMode = RepeatMode.Reverse,
        ),
        label = "glowAlpha",
    )

    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(
                brush = Brush.linearGradient(
                    colors = listOf(
                        Color(0xFF0F172A),
                        Color(0xFF1E1B4B),
                        Color(0xFF312E81),
                    ),
                    start = Offset.Zero,
                    end = Offset(900f, 500f),
                ),
            )
            .drawBehind {
                drawCircle(
                    color = DgBlue.copy(alpha = glowAlpha),
                    radius = size.width * 0.35f,
                    center = Offset(size.width * 0.85f, size.height * 0.1f),
                )
                drawCircle(
                    color = DgViolet.copy(alpha = glowAlpha * 0.8f),
                    radius = size.width * 0.28f,
                    center = Offset(size.width * 0.1f, size.height * 0.85f),
                )
            }
            .padding(20.dp),
    ) {
        Column {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                AiBadge(text = stringResource(R.string.ai_powered))
                Text("🛡️", fontSize = 28.sp)
            }
            Text(
                title,
                style = MaterialTheme.typography.headlineMedium,
                color = Color.White,
                modifier = Modifier.padding(top = 14.dp),
            )
            Text(
                subtitle,
                style = MaterialTheme.typography.bodyMedium,
                color = Color.White.copy(alpha = 0.82f),
                modifier = Modifier.padding(top = 6.dp),
            )
            Spacer(Modifier.height(16.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                HeroStatChip("🛠️", stringResource(R.string.hero_stat_tools))
                HeroStatChip("⚡", stringResource(R.string.hero_stat_fast))
                HeroStatChip("🔒", stringResource(R.string.hero_stat_private))
            }
        }
    }
}

@Composable
private fun AiBadge(text: String) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(50))
            .background(Color.White.copy(alpha = 0.12f))
            .border(1.dp, Brush.horizontalGradient(listOf(DgBlue.copy(0.6f), DgViolet.copy(0.6f))), RoundedCornerShape(50))
            .padding(horizontal = 10.dp, vertical = 5.dp),
    ) {
        Text(
            text = "✨ $text",
            style = MaterialTheme.typography.labelSmall,
            color = Color.White,
            fontWeight = FontWeight.SemiBold,
        )
    }
}

@Composable
private fun HeroStatChip(emoji: String, label: String) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(10.dp))
            .background(Color.White.copy(alpha = 0.1f))
            .padding(horizontal = 8.dp, vertical = 6.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(emoji, fontSize = 12.sp)
            Spacer(Modifier.width(4.dp))
            Text(label, style = MaterialTheme.typography.labelSmall, color = Color.White.copy(0.9f))
        }
    }
}

@Composable
fun ToolCompactCard(
    tool: CheckTool,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val title = toolString(tool.titleKey)
    val subtitle = toolString(tool.subtitleKey)
    val badge = tool.badgeKey?.let { toolString(it) }

    Card(
        onClick = onClick,
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White.copy(alpha = 0.94f)),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, Color.White),
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(3.dp)
                    .background(Brush.horizontalGradient(listOf(tool.gradientStart, tool.gradientEnd))),
            )
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 10.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                ToolIconBadge(
                    emoji = tool.emoji,
                    gradientStart = tool.gradientStart,
                    gradientEnd = tool.gradientEnd,
                    size = 40,
                )
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .padding(start = 10.dp),
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp),
                    ) {
                        Text(
                            title,
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = DgNavy,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            fontSize = 14.sp,
                        )
                        badge?.let {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(50))
                                    .background(tool.gradientStart.copy(alpha = 0.15f))
                                    .padding(horizontal = 5.dp, vertical = 1.dp),
                            ) {
                                Text(
                                    it,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = tool.gradientStart,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 8.sp,
                                )
                            }
                        }
                    }
                    Text(
                        subtitle,
                        style = MaterialTheme.typography.bodySmall,
                        color = DgMuted,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        fontSize = 11.sp,
                    )
                }
            }
        }
    }
}

@Composable
fun ToolGridCard(
    tool: CheckTool,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val title = toolString(tool.titleKey)
    val subtitle = toolString(tool.subtitleKey)
    val badge = tool.badgeKey?.let { toolString(it) }

    Card(
        onClick = onClick,
        modifier = modifier
            .drawBehind {
                drawRoundRect(
                    brush = Brush.radialGradient(
                        colors = listOf(tool.gradientStart.copy(alpha = 0.12f), Color.Transparent),
                        center = Offset(size.width * 0.2f, size.height * 0.15f),
                        radius = size.width * 0.7f,
                    ),
                    cornerRadius = androidx.compose.ui.geometry.CornerRadius(20.dp.toPx()),
                )
            },
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = DgSurface.copy(alpha = 0.92f)),
        elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, Color.White.copy(alpha = 0.7f)),
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.Top,
            ) {
                ToolIconBadge(
                    emoji = tool.emoji,
                    gradientStart = tool.gradientStart,
                    gradientEnd = tool.gradientEnd,
                )
                badge?.let {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(50))
                            .background(Brush.horizontalGradient(listOf(DgBlue, DgIndigo)))
                            .padding(horizontal = 7.dp, vertical = 3.dp),
                    ) {
                        Text(
                            it.uppercase(),
                            style = MaterialTheme.typography.labelSmall,
                            color = Color.White,
                            fontWeight = FontWeight.Bold,
                            fontSize = 9.sp,
                            letterSpacing = 0.5.sp,
                        )
                    }
                }
            }
            Text(
                title,
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = DgNavy,
                modifier = Modifier.padding(top = 12.dp),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            Text(
                subtitle,
                style = MaterialTheme.typography.bodySmall,
                color = DgMuted,
                modifier = Modifier.padding(top = 2.dp),
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
            )
            Spacer(Modifier.height(10.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(24.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .background(DgBlue.copy(alpha = 0.1f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text("→", color = DgBlueDark, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                }
                Spacer(Modifier.width(6.dp))
                Text(
                    stringResource(R.string.check_free),
                    style = MaterialTheme.typography.labelMedium,
                    color = DgBlueDark,
                    fontWeight = FontWeight.SemiBold,
                )
            }
        }
    }
}

@Composable
fun ToolIconBadge(
    emoji: String,
    gradientStart: Color,
    gradientEnd: Color,
    size: Int = 52,
) {
    Box(
        modifier = Modifier
            .size(size.dp)
            .clip(RoundedCornerShape(16.dp))
            .background(Brush.linearGradient(listOf(gradientStart, gradientEnd)))
            .border(2.dp, Color.White, RoundedCornerShape(16.dp))
            .drawBehind {
                drawCircle(
                    color = Color.White.copy(alpha = 0.25f),
                    radius = size.dp.toPx() * 0.15f,
                    center = Offset(size.dp.toPx() * 0.25f, size.dp.toPx() * 0.25f),
                )
            },
        contentAlignment = Alignment.Center,
    ) {
        Text(
            text = emoji,
            fontSize = (size * 0.46f).sp,
            style = MaterialTheme.typography.bodyLarge.copy(
                shadow = Shadow(color = Color.Black.copy(0.15f), offset = Offset(0f, 2f), blurRadius = 4f),
            ),
        )
    }
}

@Composable
fun RiskResultCard(check: CheckResponse, modifier: Modifier = Modifier) {
    val color = riskColor(check.riskLevel)
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = DgSurface),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
    ) {
        Column(modifier = Modifier.padding(20.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(riskLabel(check.riskLevel), color = color, fontWeight = FontWeight.Bold, style = MaterialTheme.typography.titleLarge)
                Text("${check.riskScore}/100", style = MaterialTheme.typography.titleMedium, color = DgMuted)
            }
            check.scamCategory?.let {
                Text(it, style = MaterialTheme.typography.bodyMedium, color = DgMuted, modifier = Modifier.padding(top = 8.dp))
            }
            check.confidenceNote?.let {
                Text(it, style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(top = 12.dp))
            }
            check.doNot?.takeIf { it.isNotEmpty() }?.let { items ->
                SectionList("Do not", items, color)
            }
            check.recommendedActions?.takeIf { it.isNotEmpty() }?.let { items ->
                SectionList("Recommended", items, DgBlueDark)
            }
            check.detectedSignals?.takeIf { it.isNotEmpty() }?.let { items ->
                SectionList("Signals detected", items, DgMuted)
            }
        }
    }
}

@Composable
fun ReportingLinksRow(
    links: List<`in`.digitalfraudsafe.guardian.data.api.ReportingLinkDto>,
    onOpenLink: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(modifier = modifier.fillMaxWidth()) {
        Text(
            stringResource(R.string.reporting_help),
            fontWeight = FontWeight.Bold,
            style = MaterialTheme.typography.titleMedium,
        )
        links.forEach { link ->
            DgSecondaryButton(
                text = "${link.label} →",
                onClick = { onOpenLink(link.url) },
                modifier = Modifier.padding(top = 8.dp),
            )
        }
    }
}

@Composable
private fun SectionList(title: String, items: List<String>, bulletColor: Color) {
    Text(title, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 16.dp))
    items.forEach { item ->
        Row(modifier = Modifier.padding(top = 6.dp)) {
            Text("•", color = bulletColor, fontWeight = FontWeight.Bold)
            Text(item, modifier = Modifier.padding(start = 8.dp), style = MaterialTheme.typography.bodyMedium)
        }
    }
}

@Composable
fun HistoryRow(
    riskLevel: String,
    riskScore: Int,
    category: String?,
    onClick: () -> Unit,
) {
    Card(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = DgSurface.copy(alpha = 0.95f)),
        border = androidx.compose.foundation.BorderStroke(1.dp, DgBorder),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(14.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(riskLabel(riskLevel), color = riskColor(riskLevel), fontWeight = FontWeight.SemiBold)
                Text(category ?: "Safety check", style = MaterialTheme.typography.bodySmall, color = DgMuted, modifier = Modifier.padding(top = 2.dp))
            }
            Box(
                modifier = Modifier
                    .size(36.dp)
                    .clip(CircleShape)
                    .background(riskColor(riskLevel).copy(alpha = 0.12f)),
                contentAlignment = Alignment.Center,
            ) {
                Text("$riskScore", fontWeight = FontWeight.Bold, color = riskColor(riskLevel), style = MaterialTheme.typography.labelMedium)
            }
        }
    }
}

@Composable
fun UpgradeTeaser(modifier: Modifier = Modifier) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color(0xFFEEF2FF)),
        border = androidx.compose.foundation.BorderStroke(1.dp, DgIndigo.copy(alpha = 0.2f)),
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("✨", fontSize = 24.sp)
            Column(modifier = Modifier.padding(start = 12.dp)) {
                Text(stringResource(R.string.free_plan), fontWeight = FontWeight.SemiBold, color = DgNavy)
                Text(
                    stringResource(R.string.upgrade_teaser),
                    style = MaterialTheme.typography.bodySmall,
                    color = DgMuted,
                    modifier = Modifier.padding(top = 4.dp),
                )
            }
        }
    }
}
