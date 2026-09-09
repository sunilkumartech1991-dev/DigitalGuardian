package `in`.digitalfraudsafe.guardian.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import `in`.digitalfraudsafe.guardian.ui.theme.DgBackground
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgGradientEnd
import `in`.digitalfraudsafe.guardian.ui.theme.DgGradientMid
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import `in`.digitalfraudsafe.guardian.ui.theme.DgPink
import `in`.digitalfraudsafe.guardian.ui.theme.DgTeal
import `in`.digitalfraudsafe.guardian.ui.theme.DgViolet

@Composable
fun AiMeshBackground(
    modifier: Modifier = Modifier,
    content: @Composable BoxScope.() -> Unit,
) {
    Box(
        modifier = modifier
            .fillMaxSize()
            .background(
                brush = Brush.verticalGradient(
                    colors = listOf(
                        Color(0xFFEEF2FF),
                        DgBackground,
                        Color(0xFFF8FAFC),
                    ),
                ),
            )
            .drawBehind {
                drawRect(
                    brush = Brush.radialGradient(
                        colors = listOf(DgBlue.copy(alpha = 0.18f), Color.Transparent),
                        center = Offset(size.width * 0.15f, size.height * 0.05f),
                        radius = size.width * 0.75f,
                    ),
                )
                drawRect(
                    brush = Brush.radialGradient(
                        colors = listOf(DgViolet.copy(alpha = 0.14f), Color.Transparent),
                        center = Offset(size.width * 0.95f, size.height * 0.12f),
                        radius = size.width * 0.6f,
                    ),
                )
                drawRect(
                    brush = Brush.radialGradient(
                        colors = listOf(DgPink.copy(alpha = 0.08f), Color.Transparent),
                        center = Offset(size.width * 0.5f, size.height * 0.55f),
                        radius = size.width * 0.5f,
                    ),
                )
                drawRect(
                    brush = Brush.radialGradient(
                        colors = listOf(DgTeal.copy(alpha = 0.10f), Color.Transparent),
                        center = Offset(0f, size.height * 0.85f),
                        radius = size.width * 0.55f,
                    ),
                )
                drawRect(
                    brush = Brush.linearGradient(
                        colors = listOf(
                            DgIndigo.copy(alpha = 0.03f),
                            Color.Transparent,
                            DgGradientMid.copy(alpha = 0.04f),
                            Color.Transparent,
                            DgGradientEnd.copy(alpha = 0.03f),
                        ),
                        start = Offset(0f, 0f),
                        end = Offset(size.width, size.height),
                    ),
                )
                val step = 32.dp.toPx()
                var x = 0f
                while (x < size.width) {
                    var y = 0f
                    while (y < size.height) {
                        drawCircle(
                            color = DgBlue.copy(alpha = 0.035f),
                            radius = 1.4f,
                            center = Offset(x, y),
                        )
                        y += step
                    }
                    x += step
                }
            },
        content = content,
    )
}
